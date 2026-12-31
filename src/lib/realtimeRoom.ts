import type { RealtimeChannel } from '@supabase/supabase-js';
import { getSupabaseClient } from './supabase';
import type { Player, RoomState, TransportMode } from '../types/game';

export type RoomConnectionStatus = 'connecting' | 'connected' | 'error';

export type RoomEvent =
  | { type: 'state_sync'; state: RoomState; senderId: string }
  | { type: 'request_state'; senderId: string }
  | { type: 'cast_vote'; voterId: string; targetId: string }
  | { type: 'spy_guess'; spyId: string; locationId: string }
  | { type: 'art_sync'; urls: Record<string, string>; senderId: string }
  | { type: 'local_presence_ping'; player: Player }
  | { type: 'local_presence_leave'; playerId: string };

export interface RoomSessionCallbacks {
  onStatusChange: (status: RoomConnectionStatus, mode: TransportMode, detail?: string) => void;
  onPlayersChange: (players: Player[]) => void;
  onEvent: (event: RoomEvent) => void;
}

export interface RoomSession {
  mode: TransportMode;
  send: (event: RoomEvent) => Promise<void>;
  disconnect: () => Promise<void>;
}

/**
 * Connects to a room code using Supabase Realtime (Presence + Broadcast) when configured,
 * or automatically falls back to browser BroadcastChannel for instant multi-tab local testing.
 */
export function connectToRoom(
  roomCode: string,
  player: Player,
  callbacks: RoomSessionCallbacks
): RoomSession {
  const supabase = getSupabaseClient();
  const topic = `spyfall:room:${roomCode}`;

  if (supabase) {
    return connectSupabaseRoom(topic, player, callbacks);
  }
  return connectLocalRoom(topic, player, callbacks);
}

function connectSupabaseRoom(
  topic: string,
  player: Player,
  callbacks: RoomSessionCallbacks
): RoomSession {
  const supabase = getSupabaseClient()!;
  callbacks.onStatusChange('connecting', 'supabase');

  const channel: RealtimeChannel = supabase.channel(topic, {
    config: {
      broadcast: { self: false },
      presence: { key: player.id },
    },
  });

  const emitPresencePlayers = () => {
    const rawState = channel.presenceState<Player>();
    const map = new Map<string, Player>();

    for (const entries of Object.values(rawState)) {
      for (const entry of entries) {
        if (entry && entry.id) {
          map.set(entry.id, {
            id: entry.id,
            name: entry.name,
            isHost: Boolean(entry.isHost),
            joinedAt: entry.joinedAt ?? Date.now(),
            avatarColor: entry.avatarColor ?? '#C99A49',
          });
        }
      }
    }

    if (!map.has(player.id)) {
      map.set(player.id, player);
    }

    const sorted = Array.from(map.values()).sort((a, b) => a.joinedAt - b.joinedAt);
    callbacks.onPlayersChange(sorted);
  };

  channel
    .on('presence', { event: 'sync' }, emitPresencePlayers)
    .on('presence', { event: 'join' }, emitPresencePlayers)
    .on('presence', { event: 'leave' }, emitPresencePlayers)
    .on('broadcast', { event: 'room_event' }, ({ payload }) => {
      if (payload) {
        callbacks.onEvent(payload as RoomEvent);
      }
    })
    .subscribe(async (status, err) => {
      if (status === 'SUBSCRIBED') {
        await channel.track(player);
        callbacks.onStatusChange('connected', 'supabase');
        await channel.send({
          type: 'broadcast',
          event: 'room_event',
          payload: { type: 'request_state', senderId: player.id } satisfies RoomEvent,
        });
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        callbacks.onStatusChange(
          'error',
          'supabase',
          err?.message || 'Não foi possível conectar ao canal Supabase Realtime.'
        );
      }
    });

  return {
    mode: 'supabase',
    send: async (event: RoomEvent) => {
      await channel.send({
        type: 'broadcast',
        event: 'room_event',
        payload: event,
      });
    },
    disconnect: async () => {
      try {
        await channel.untrack();
      } catch {
        // Ignore untrack error on teardown
      }
      await supabase.removeChannel(channel);
    },
  };
}

function connectLocalRoom(
  topic: string,
  player: Player,
  callbacks: RoomSessionCallbacks
): RoomSession {
  callbacks.onStatusChange('connecting', 'local');

  const peers = new Map<string, { player: Player; lastSeen: number }>();
  peers.set(player.id, { player, lastSeen: Date.now() });

  const emitPlayers = () => {
    const now = Date.now();
    for (const [id, entry] of peers.entries()) {
      if (id !== player.id && now - entry.lastSeen > 12_000) {
        peers.delete(id);
      }
    }
    const sorted = Array.from(peers.values())
      .map((entry) => entry.player)
      .sort((a, b) => a.joinedAt - b.joinedAt);
    callbacks.onPlayersChange(sorted);
  };

  let bc: BroadcastChannel | null = null;
  try {
    bc = new BroadcastChannel(topic);
  } catch {
    bc = null;
  }

  const post = (event: RoomEvent) => {
    bc?.postMessage(event);
  };

  if (bc) {
    bc.onmessage = (msg: MessageEvent<RoomEvent>) => {
      const event = msg.data;
      if (!event) return;

      if (event.type === 'local_presence_ping') {
        peers.set(event.player.id, { player: event.player, lastSeen: Date.now() });
        emitPlayers();
        return;
      }

      if (event.type === 'local_presence_leave') {
        peers.delete(event.playerId);
        emitPlayers();
        return;
      }

      callbacks.onEvent(event);
    };
  }

  emitPlayers();
  callbacks.onStatusChange('connected', 'local');
  post({ type: 'local_presence_ping', player });
  post({ type: 'request_state', senderId: player.id });

  const heartbeat = window.setInterval(() => {
    peers.set(player.id, { player, lastSeen: Date.now() });
    post({ type: 'local_presence_ping', player });
    emitPlayers();
  }, 3000);

  const handleBeforeUnload = () => {
    post({ type: 'local_presence_leave', playerId: player.id });
  };
  window.addEventListener('beforeunload', handleBeforeUnload);

  return {
    mode: 'local',
    send: async (event: RoomEvent) => {
      post(event);
    },
    disconnect: async () => {
      window.clearInterval(heartbeat);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      post({ type: 'local_presence_leave', playerId: player.id });
      bc?.close();
    },
  };
}
