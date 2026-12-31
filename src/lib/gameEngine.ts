import { LOCATION_BY_ID, PRINCIPAL_LOCATION_IDS } from '../data/locations';
import type { Player, RoleAssignment, RoomState, VoteOutcome } from '../types/game';

const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const AVATAR_TONES = [
  '#C99A49',
  '#B83B32',
  '#5A7D65',
  '#5B7A8C',
  '#A66E4E',
  '#8C6B53',
  '#7A8450',
  '#9E5847',
];

const BOT_NAMES = [
  'Agente Clara',
  'Inspetor Marcos',
  'Dama Sofia',
  'Barão Lucas',
  'Perita Helena',
  'Coronel André',
  'Sra. Beatriz',
  'Detetive Caio',
];

function secureRandomInt(max: number): number {
  if (max <= 1) return 0;
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = secureRandomInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateRoomCode(): string {
  let code = '';
  for (let i = 0; i < 5; i += 1) {
    code += ROOM_ALPHABET[secureRandomInt(ROOM_ALPHABET.length)];
  }
  return code;
}

export function normalizeRoomCode(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6);
}

export function pickAvatarColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return AVATAR_TONES[hash % AVATAR_TONES.length];
}

export function getOrCreatePlayerId(): string {
  const key = 'dossie_oculto_player_id_v1';
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = `p_${Date.now().toString(36)}_${secureRandomInt(1_000_000).toString(36)}`;
    sessionStorage.setItem(key, id);
  }
  return id;
}

export const VOTE_NOBODY_ID = '__nobody__';
export const VOTING_DURATION_SECONDS = 120; // 2 minutos para votar

export function createInitialRoomState(code: string, hostId: string): RoomState {
  return {
    code,
    phase: 'lobby',
    hostId,
    roundNumber: 0,
    votingRoundNumber: 1,
    durationSeconds: 420, // 7 minutos por padrão (faixa 5-8 min)
    startedAt: null,
    remainingSecondsAtPause: null,
    votingStartedAt: null,
    locationId: null,
    spyId: null,
    firstPlayerId: null,
    assignments: {},
    votes: {},
    eliminatedPlayerIds: [],
    lastVoteOutcome: null,
    enabledLocationIds: [...PRINCIPAL_LOCATION_IDS],
    bots: [],
    result: null,
    updatedAt: Date.now(),
  };
}

export function createBotPlayer(existingPlayers: Player[]): Player {
  const existingNames = new Set(existingPlayers.map((p) => p.name));
  const nextName =
    BOT_NAMES.find((n) => !existingNames.has(n)) ?? `Agente #${existingPlayers.length + 1}`;
  const id = `bot_${Date.now().toString(36)}_${secureRandomInt(99999)}`;
  return {
    id,
    name: nextName,
    isHost: false,
    isBot: true,
    joinedAt: Date.now(),
    avatarColor: pickAvatarColor(id),
  };
}

const PRINCIPAL_ID_SET = new Set(PRINCIPAL_LOCATION_IDS);

export function startNewRound(state: RoomState, players: Player[]): RoomState {
  const validEnabled = state.enabledLocationIds.filter((id) => PRINCIPAL_ID_SET.has(id));
  const activeLocations =
    validEnabled.length > 0 ? validEnabled : PRINCIPAL_LOCATION_IDS;
  const locationId = activeLocations[secureRandomInt(activeLocations.length)];
  const location = LOCATION_BY_ID[locationId];

  const shuffledPlayers = shuffleArray(players);
  const spy = shuffledPlayers[0];
  const shuffledRoleIndices = shuffleArray(location.roles.map((_, i) => i));
  const firstPlayer = players[secureRandomInt(players.length)];

  const assignments: Record<string, RoleAssignment> = {};
  let roleCursor = 0;

  for (const player of players) {
    if (player.id === spy.id) {
      assignments[player.id] = {
        playerId: player.id,
        isSpy: true,
        locationId: null,
        role: 'Infiltrado',
        roleDescription:
          'Você não sabe o local. Ouça as perguntas, disfarce suas respostas e descubra onde todos estão.',
      };
    } else {
      const idx = shuffledRoleIndices[roleCursor % shuffledRoleIndices.length];
      const pickedRole = location.roles[idx];
      assignments[player.id] = {
        playerId: player.id,
        isSpy: false,
        locationId: location.id,
        roleIndex: idx,
        role: pickedRole.name,
        roleDescription: pickedRole.description,
      };
      roleCursor += 1;
    }
  }

  return {
    ...state,
    phase: 'playing',
    roundNumber: state.roundNumber + 1,
    votingRoundNumber: 1,
    startedAt: Date.now(),
    remainingSecondsAtPause: null,
    votingStartedAt: null,
    locationId: location.id,
    spyId: spy.id,
    firstPlayerId: firstPlayer.id,
    assignments,
    votes: {},
    eliminatedPlayerIds: [],
    lastVoteOutcome: null,
    result: null,
    updatedAt: Date.now(),
  };
}

/**
 * Evaluates a voting round using Infiltrado rules:
 * - "Votar em ninguém" (VOTE_NOBODY_ID) competes directly in the tally.
 * - A player is ONLY eliminated if they have strictly more votes than EVERY other
 *   player AND strictly more votes than "Ninguém".
 * - If "Ninguém" gets more votes than (or ties with) the top player, or if two
 *   players tie for most voted, nobody is eliminated and the game continues.
 */
export function evaluateVoteTally(
  tally: Record<string, number>,
  activePlayers: Array<{ id: string; name: string }>,
  spyId: string | null
): VoteOutcome {
  const activeIds = new Set(activePlayers.map((p) => p.id));
  const cleanTally: Record<string, number> = {};
  let totalVotes = 0;

  const nobodyVotes = Math.max(0, Math.floor(tally[VOTE_NOBODY_ID] ?? 0));
  if (nobodyVotes > 0) {
    cleanTally[VOTE_NOBODY_ID] = nobodyVotes;
    totalVotes += nobodyVotes;
  }

  const candidateCounts: Array<{ id: string; name: string; count: number }> = [];
  for (const p of activePlayers) {
    if (!activeIds.has(p.id)) continue;
    const c = Math.max(0, Math.floor(tally[p.id] ?? 0));
    if (c > 0) {
      cleanTally[p.id] = c;
      totalVotes += c;
      candidateCounts.push({ id: p.id, name: p.name, count: c });
    }
  }

  candidateCounts.sort((a, b) => b.count - a.count);
  const top = candidateCounts[0];
  const second = candidateCounts[1];
  const topPlayerVotes = top?.count ?? 0;

  if (totalVotes === 0) {
    return {
      type: 'no_votes',
      nobodyVotes: 0,
      topPlayerVotes: 0,
      totalVotes: 0,
      tally: cleanTally,
      summary: 'Nenhum voto registrado. Ninguém foi eliminado e a partida continua!',
      talliedAt: Date.now(),
    };
  }

  if (topPlayerVotes === 0) {
    return {
      type: 'nobody_won',
      nobodyVotes,
      topPlayerVotes: 0,
      totalVotes,
      tally: cleanTally,
      summary: `Todos votaram em Ninguém (${nobodyVotes} ${nobodyVotes === 1 ? 'voto' : 'votos'}). Ninguém saiu e o jogo continua!`,
      talliedAt: Date.now(),
    };
  }

  // If "Ninguém" has strictly more votes than — or ties with — the most voted player, nobody leaves
  if (nobodyVotes >= topPlayerVotes) {
    const summary =
      nobodyVotes > topPlayerVotes
        ? `A maioria votou em Ninguém (${nobodyVotes} vs ${topPlayerVotes} em ${top.name}). ${top.name} não sai e o jogo continua!`
        : `Empate entre Ninguém (${nobodyVotes}) e ${top.name} (${topPlayerVotes}). Ninguém foi eliminado e o jogo continua!`;
    return {
      type: 'nobody_won',
      topCandidateName: top.name,
      nobodyVotes,
      topPlayerVotes,
      totalVotes,
      tally: cleanTally,
      summary,
      talliedAt: Date.now(),
    };
  }

  // If two or more players tie at the top, nobody is uniquely the most voted
  if (second && second.count === topPlayerVotes) {
    return {
      type: 'tie',
      tiedNames: [top.name, second.name],
      nobodyVotes,
      topPlayerVotes,
      totalVotes,
      tally: cleanTally,
      summary: `Empate entre ${top.name} e ${second.name} (${topPlayerVotes} ${topPlayerVotes === 1 ? 'voto' : 'votos'} cada). Ninguém saiu e o jogo continua!`,
      talliedAt: Date.now(),
    };
  }

  // Strictly most voted player leaves!
  const isSpy = top.id === spyId;
  if (isSpy) {
    return {
      type: 'eliminated_spy',
      eliminatedPlayerId: top.id,
      eliminatedPlayerName: top.name,
      nobodyVotes,
      topPlayerVotes,
      totalVotes,
      tally: cleanTally,
      summary: `${top.name} foi o(a) mais votado(a) (${topPlayerVotes} ${topPlayerVotes === 1 ? 'voto' : 'votos'}) e era o Infiltrado! Os Civis venceram!`,
      talliedAt: Date.now(),
    };
  }

  return {
    type: 'eliminated_civilian',
    eliminatedPlayerId: top.id,
    eliminatedPlayerName: top.name,
    nobodyVotes,
    topPlayerVotes,
    totalVotes,
    tally: cleanTally,
    summary: `${top.name} foi o(a) mais votado(a) (${topPlayerVotes} ${topPlayerVotes === 1 ? 'voto' : 'votos'}) e saiu da partida — mas era Civil inocente! O Infiltrado ainda está solto.`,
    talliedAt: Date.now(),
  };
}

export function evaluateVotesMap(
  votes: Record<string, string>,
  activePlayers: Array<{ id: string; name: string }>,
  spyId: string | null
): VoteOutcome {
  const activeIds = new Set(activePlayers.map((p) => p.id));
  const tally: Record<string, number> = {};
  for (const [voterId, targetId] of Object.entries(votes)) {
    if (!activeIds.has(voterId)) continue;
    if (targetId === VOTE_NOBODY_ID || activeIds.has(targetId)) {
      tally[targetId] = (tally[targetId] ?? 0) + 1;
    }
  }
  return evaluateVoteTally(tally, activePlayers, spyId);
}

export function fillMissingVotesWithNobody(
  votes: Record<string, string>,
  activePlayers: Array<{ id: string; name: string }>
): { votes: Record<string, string>; autoNobodyCount: number } {
  const filled: Record<string, string> = { ...votes };
  let autoNobodyCount = 0;
  for (const player of activePlayers) {
    if (!filled[player.id]) {
      filled[player.id] = VOTE_NOBODY_ID;
      autoNobodyCount += 1;
    }
  }
  return { votes: filled, autoNobodyCount };
}

export function getVotingRemainingSeconds(state: RoomState, now = Date.now()): number {
  if (state.phase !== 'voting' || state.lastVoteOutcome !== null || !state.votingStartedAt) {
    return 0;
  }
  const elapsed = Math.floor((now - state.votingStartedAt) / 1000);
  return Math.max(0, VOTING_DURATION_SECONDS - elapsed);
}

export function getRemainingSeconds(state: RoomState, now = Date.now()): number {
  if (state.phase === 'lobby') return state.durationSeconds;
  if (state.phase === 'paused' || state.phase === 'voting') {
    return Math.max(0, state.remainingSecondsAtPause ?? state.durationSeconds);
  }
  if (state.phase === 'ended') {
    return Math.max(0, state.remainingSecondsAtPause ?? 0);
  }
  if (!state.startedAt) return state.durationSeconds;
  const elapsed = Math.floor((now - state.startedAt) / 1000);
  return Math.max(0, state.durationSeconds - elapsed);
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
