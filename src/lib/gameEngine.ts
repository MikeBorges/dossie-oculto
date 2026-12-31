import { ALL_LOCATION_IDS, LOCATION_BY_ID } from '../data/locations';
import type { Player, RoleAssignment, RoomState } from '../types/game';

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

export function createInitialRoomState(code: string, hostId: string): RoomState {
  return {
    code,
    phase: 'lobby',
    hostId,
    roundNumber: 0,
    durationSeconds: 420, // 7 minutos por padrão (faixa 5-8 min)
    startedAt: null,
    remainingSecondsAtPause: null,
    locationId: null,
    spyId: null,
    firstPlayerId: null,
    assignments: {},
    votes: {},
    enabledLocationIds: [...ALL_LOCATION_IDS],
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

export function startNewRound(state: RoomState, players: Player[]): RoomState {
  const activeLocations =
    state.enabledLocationIds.length > 0 ? state.enabledLocationIds : ALL_LOCATION_IDS;
  const locationId = activeLocations[secureRandomInt(activeLocations.length)];
  const location = LOCATION_BY_ID[locationId];

  const shuffledPlayers = shuffleArray(players);
  const spy = shuffledPlayers[0];
  const shuffledRoles = shuffleArray(location.roles);
  const firstPlayer = players[secureRandomInt(players.length)];

  const assignments: Record<string, RoleAssignment> = {};
  let roleIndex = 0;

  for (const player of players) {
    if (player.id === spy.id) {
      assignments[player.id] = {
        playerId: player.id,
        isSpy: true,
        locationId: null,
        role: 'Espião Infiltrado',
        roleDescription:
          'Você não sabe o local. Ouça as perguntas, disfarce suas respostas e descubra onde todos estão.',
      };
    } else {
      const pickedRole = shuffledRoles[roleIndex % shuffledRoles.length];
      assignments[player.id] = {
        playerId: player.id,
        isSpy: false,
        locationId: location.id,
        role: pickedRole.name,
        roleDescription: pickedRole.description,
      };
      roleIndex += 1;
    }
  }

  return {
    ...state,
    phase: 'playing',
    roundNumber: state.roundNumber + 1,
    startedAt: Date.now(),
    remainingSecondsAtPause: null,
    locationId: location.id,
    spyId: spy.id,
    firstPlayerId: firstPlayer.id,
    assignments,
    votes: {},
    result: null,
    updatedAt: Date.now(),
  };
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
