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
  role: string;
  roleDescription: string;
}

export interface RoundResult {
  winner: 'civilians' | 'spy';
  reason: string;
  accusedPlayerId?: string;
  guessedLocationId?: string;
  endedAt: number;
}

export interface RoomState {
  code: string;
  phase: GamePhase;
  hostId: string;
  roundNumber: number;
  durationSeconds: number;
  startedAt: number | null;
  remainingSecondsAtPause: number | null;
  locationId: string | null;
  spyId: string | null;
  firstPlayerId: string | null;
  assignments: Record<string, RoleAssignment>;
  votes: Record<string, string>;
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
