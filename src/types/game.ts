export type GamePhase = 'lobby' | 'playing' | 'paused' | 'voting' | 'ended';

export type TransportMode = 'supabase' | 'local';

export interface RoleDefinition {
  name: string;
  description: string;
}

export interface LocationScenario {
  id: string;
  number: number;
  name: string;
  shortName: string;
  category: 'Cultura' | 'Operações' | 'Trânsito' | 'Urbano' | 'Lazer' | 'Gala' | 'Aventura';
  pack: 'principal' | 'expansao';
  tagline: string;
  roles: RoleDefinition[];
  defaultArtUrl?: string;
  palette: [string, string, string];
  motif: string;
}

export interface Player {
  id: string;
  name: string;
  isHost: boolean;
  isBot?: boolean;
  joinedAt: number;
  avatarColor: string;
}

export interface RoleAssignment {
  playerId: string;
  isSpy: boolean;
  locationId: string | null;
  roleIndex?: number;
  role: string;
  roleDescription: string;
}

export interface VoteOutcome {
  type: 'eliminated_civilian' | 'eliminated_spy' | 'nobody_won' | 'tie' | 'no_votes';
  eliminatedPlayerId?: string;
  eliminatedPlayerName?: string;
  topCandidateName?: string;
  tiedNames?: [string, string];
  autoNobodyCount?: number;
  nobodyVotes: number;
  topPlayerVotes: number;
  totalVotes: number;
  tally: Record<string, number>;
  summary: string;
  talliedAt: number;
}

export interface RoundResult {
  winner: 'civilians' | 'spy';
  reason: string;
  accusedPlayerId?: string;
  guessedLocationId?: string;
  isCorrectGuess?: boolean;
  outcome?: VoteOutcome;
  endedAt: number;
}

export interface RoomState {
  code: string;
  phase: GamePhase;
  hostId: string;
  roundNumber: number;
  votingRoundNumber: number;
  durationSeconds: number;
  startedAt: number | null;
  remainingSecondsAtPause: number | null;
  votingStartedAt: number | null;
  locationId: string | null;
  spyId: string | null;
  firstPlayerId: string | null;
  assignments: Record<string, RoleAssignment>;
  votes: Record<string, string>;
  eliminatedPlayerIds: string[];
  lastVoteOutcome: VoteOutcome | null;
  enabledLocationIds: string[];
  bots: Player[];
  result: RoundResult | null;
  updatedAt: number;
}

export interface SupabaseCredentials {
  url: string;
  publishableKey: string;
}

export interface CardArtEntry {
  cardId: string;
  dataUrl: string;
  fileName: string;
  width: number;
  height: number;
  updatedAt: number;
  remoteUrl?: string;
}
