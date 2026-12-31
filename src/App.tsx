import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CARD_BACK_ID, LOCATION_BY_ID, SPY_CARD_ID } from './data/locations';
import { loadAllCardArt } from './lib/artStorage';
import {
  createBotPlayer,
  createInitialRoomState,
  evaluateVotesMap,
  generateRoomCode,
  getOrCreatePlayerId,
  getRemainingSeconds,
  normalizeRoomCode,
  pickAvatarColor,
  startNewRound,
  VOTE_NOBODY_ID,
} from './lib/gameEngine';
import {
  connectToRoom,
  type RoomConnectionStatus,
  type RoomEvent,
  type RoomSession,
} from './lib/realtimeRoom';
import { getSavedSupabaseCredentials } from './lib/supabase';
import type { CardArtEntry, Player, RoomState, TransportMode } from './types/game';
import { HomeView } from './components/HomeView';
import { LobbyView } from './components/LobbyView';
import { GameView } from './components/GameView';
import { PassAndPlayView } from './components/PassAndPlayView';
import { CardArtStudioModal } from './components/CardArtStudioModal';
import { SupabaseConfigModal } from './components/SupabaseConfigModal';

const PLAYER_NAME_KEY = 'dossie_oculto_player_name_v1';

export function App() {
  const [playerId] = useState<string>(() => getOrCreatePlayerId());
  const [playerName, setPlayerName] = useState<string>(
    () => localStorage.getItem(PLAYER_NAME_KEY) ?? ''
  );
  const [initialUrlCode] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return normalizeRoomCode(params.get('sala') ?? '');
  });

  const [isPassAndPlay, setIsPassAndPlay] = useState(false);
  const [roomCode, setRoomCode] = useState<string | null>(null);
  const [roomState, setRoomState] = useState<RoomState | null>(null);
  const [presencePlayers, setPresencePlayers] = useState<Player[]>([]);
  const [connectionStatus, setConnectionStatus] =
    useState<RoomConnectionStatus>('connecting');
  const [connectionDetail, setConnectionDetail] = useState<string | undefined>();
  const [transportMode, setTransportMode] = useState<TransportMode>(() =>
    getSavedSupabaseCredentials() ? 'supabase' : 'local'
  );
  const [supabaseVersion, setSupabaseVersion] = useState(0);

  const [localArtEntries, setLocalArtEntries] = useState<Record<string, CardArtEntry>>({});
  const [remoteArtUrls, setRemoteArtUrls] = useState<Record<string, string>>({});

  const [isArtStudioOpen, setIsArtStudioOpen] = useState(false);
  const [isSupabaseModalOpen, setIsSupabaseModalOpen] = useState(false);

  const sessionRef = useRef<RoomSession | null>(null);
  const roomStateRef = useRef<RoomState | null>(null);
  const presencePlayersRef = useRef<Player[]>([]);
  const localArtEntriesRef = useRef<Record<string, CardArtEntry>>({});

  roomStateRef.current = roomState;
  presencePlayersRef.current = presencePlayers;
  localArtEntriesRef.current = localArtEntries;

  // Load saved 2:3 artworks from IndexedDB
  useEffect(() => {
    void loadAllCardArt().then(setLocalArtEntries);
  }, []);

  const isSupabaseConfigured = useMemo(
    () => Boolean(getSavedSupabaseCredentials()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [supabaseVersion]
  );

  // Merge local IndexedDB art + host-synced remote Supabase Storage URLs
  const mergedArtUrls = useMemo(() => {
    const urls: Record<string, string> = { ...remoteArtUrls };
    for (const [cardId, entry] of Object.entries(localArtEntries)) {
      urls[cardId] = entry.dataUrl || entry.remoteUrl || urls[cardId];
    }
    return urls;
  }, [localArtEntries, remoteArtUrls]);

  // Combined list of connected human players + host-added test bots
  const allPlayers = useMemo(() => {
    const bots = roomState?.bots ?? [];
    return [...presencePlayers, ...bots];
  }, [presencePlayers, roomState?.bots]);

  const broadcastState = useCallback((nextState: RoomState) => {
    setRoomState(nextState);
    roomStateRef.current = nextState;
    void sessionRef.current?.send({
      type: 'state_sync',
      state: nextState,
      senderId: playerId,
    });
  }, [playerId]);

  const broadcastRemoteArt = useCallback(
    (entries: Record<string, CardArtEntry>) => {
      const urls: Record<string, string> = {};
      for (const [cardId, entry] of Object.entries(entries)) {
        if (entry.remoteUrl) {
          urls[cardId] = entry.remoteUrl;
        }
      }
      if (Object.keys(urls).length > 0) {
        void sessionRef.current?.send({
          type: 'art_sync',
          urls,
          senderId: playerId,
        });
      }
    },
    [playerId]
  );

  const evaluateSpyGuess = useCallback(
    (current: RoomState, spyId: string, locationId: string): RoomState => {
      if (current.phase === 'ended' || current.spyId !== spyId) return current;
      const guessedLoc = LOCATION_BY_ID[locationId];
      const secretLoc = current.locationId ? LOCATION_BY_ID[current.locationId] : null;
      const isCorrect = locationId === current.locationId;

      return {
        ...current,
        phase: 'ended',
        remainingSecondsAtPause: getRemainingSeconds(current),
        result: {
          winner: isCorrect ? 'spy' : 'civilians',
          guessedLocationId: locationId,
          endedAt: Date.now(),
          reason: isCorrect
            ? `O Infiltrado acertou o local secreto (${guessedLoc?.name ?? locationId})!`
            : `O Infiltrado arriscou "${guessedLoc?.name ?? locationId}", mas o local secreto era "${secretLoc?.name ?? ''}".`,
        },
        updatedAt: Date.now(),
      };
    },
    []
  );

  // Connect / reconnect to Realtime room channel
  useEffect(() => {
    if (!roomCode || !playerName) return;

    const currentPlayer: Player = {
      id: playerId,
      name: playerName,
      isHost: roomStateRef.current?.hostId === playerId,
      joinedAt: Date.now(),
      avatarColor: pickAvatarColor(playerId),
    };

    const session = connectToRoom(roomCode, currentPlayer, {
      onStatusChange: (status, mode, detail) => {
        setConnectionStatus(status);
        setTransportMode(mode);
        setConnectionDetail(detail);
      },
      onPlayersChange: (players) => {
        setPresencePlayers(players);
        presencePlayersRef.current = players;

        // Host migration if current host left the room
        const current = roomStateRef.current;
        if (current && players.length > 0) {
          const hostStillPresent = players.some((p) => p.id === current.hostId);
          if (!hostStillPresent && players[0].id === playerId) {
            const migrated: RoomState = {
              ...current,
              hostId: playerId,
              updatedAt: Date.now(),
            };
            broadcastState(migrated);
          }
        }
      },
      onEvent: (event: RoomEvent) => {
        const current = roomStateRef.current;

        if (event.type === 'state_sync') {
          if (!current || event.state.updatedAt >= current.updatedAt) {
            setRoomState(event.state);
            roomStateRef.current = event.state;
          }
          return;
        }

        if (event.type === 'art_sync') {
          setRemoteArtUrls((prev) => ({ ...prev, ...event.urls }));
          return;
        }

        if (!current) return;

        // Host-authoritative handlers
        if (current.hostId === playerId) {
          if (event.type === 'request_state' && event.senderId !== playerId) {
            void sessionRef.current?.send({
              type: 'state_sync',
              state: current,
              senderId: playerId,
            });
            broadcastRemoteArt(localArtEntriesRef.current);
          } else if (event.type === 'cast_vote') {
            const eliminated = current.eliminatedPlayerIds ?? [];
            if (
              current.lastVoteOutcome !== null ||
              eliminated.includes(event.voterId) ||
              (event.targetId !== VOTE_NOBODY_ID && eliminated.includes(event.targetId)) ||
              event.targetId === event.voterId
            ) {
              return;
            }
            const next: RoomState = {
              ...current,
              votes: { ...current.votes, [event.voterId]: event.targetId },
              updatedAt: Date.now(),
            };
            broadcastState(next);
          } else if (event.type === 'spy_guess') {
            const next = evaluateSpyGuess(current, event.spyId, event.locationId);
            broadcastState(next);
          }
        }
      },
    });

    sessionRef.current = session;

    return () => {
      void session.disconnect();
      sessionRef.current = null;
    };
  }, [
    roomCode,
    playerName,
    playerId,
    supabaseVersion,
    broadcastState,
    broadcastRemoteArt,
    evaluateSpyGuess,
  ]);

  // Host monitors countdown expiration -> transitions to Voting Round (never ends the game)
  useEffect(() => {
    if (!roomState || roomState.phase !== 'playing' || roomState.hostId !== playerId) {
      return;
    }

    const interval = window.setInterval(() => {
      const current = roomStateRef.current;
      if (!current || current.phase !== 'playing') return;
      if (getRemainingSeconds(current) <= 0) {
        const next: RoomState = {
          ...current,
          phase: 'voting',
          remainingSecondsAtPause: 0,
          lastVoteOutcome: null,
          updatedAt: Date.now(),
        };
        broadcastState(next);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [roomState, playerId, broadcastState]);

  const handleCreateRoom = (name: string) => {
    localStorage.setItem(PLAYER_NAME_KEY, name);
    setPlayerName(name);
    const code = generateRoomCode();
    const initial = createInitialRoomState(code, playerId);
    setRoomState(initial);
    roomStateRef.current = initial;
    setRoomCode(code);
    window.history.replaceState({}, '', `?sala=${code}`);
  };

  const handleJoinRoom = (name: string, code: string) => {
    localStorage.setItem(PLAYER_NAME_KEY, name);
    setPlayerName(name);
    const normalized = normalizeRoomCode(code);
    // Start with temporary placeholder state until host hydrates via Realtime state_sync
    const initial: RoomState = {
      ...createInitialRoomState(normalized, playerId),
      updatedAt: 0,
    };
    setRoomState(initial);
    roomStateRef.current = initial;
    setRoomCode(normalized);
    window.history.replaceState({}, '', `?sala=${normalized}`);
  };

  const handleLeaveRoom = () => {
    void sessionRef.current?.disconnect();
    sessionRef.current = null;
    setRoomCode(null);
    setRoomState(null);
    setPresencePlayers([]);
    window.history.replaceState({}, '', window.location.pathname);
  };

  const handleChangeDuration = (seconds: number) => {
    if (!roomState || roomState.hostId !== playerId) return;
    broadcastState({
      ...roomState,
      durationSeconds: seconds,
      updatedAt: Date.now(),
    });
  };

  const handleToggleLocation = (locationId: string) => {
    if (!roomState || roomState.hostId !== playerId) return;
    const set = new Set(roomState.enabledLocationIds);
    if (set.has(locationId)) {
      if (set.size <= 1) return; // Always keep at least 1 location
      set.delete(locationId);
    } else {
      set.add(locationId);
    }
    broadcastState({
      ...roomState,
      enabledLocationIds: Array.from(set),
      updatedAt: Date.now(),
    });
  };

  const handleSelectLocations = (locationIds: string[]) => {
    if (!roomState || roomState.hostId !== playerId || locationIds.length === 0) return;
    broadcastState({
      ...roomState,
      enabledLocationIds: [...locationIds],
      updatedAt: Date.now(),
    });
  };

  const handleAddBot = () => {
    if (!roomState || roomState.hostId !== playerId || allPlayers.length >= 10) return;
    const bot = createBotPlayer(allPlayers);
    broadcastState({
      ...roomState,
      bots: [...roomState.bots, bot],
      updatedAt: Date.now(),
    });
  };

  const handleRemoveBot = (botId: string) => {
    if (!roomState || roomState.hostId !== playerId) return;
    broadcastState({
      ...roomState,
      bots: roomState.bots.filter((b) => b.id !== botId),
      updatedAt: Date.now(),
    });
  };

  const handleStartGame = () => {
    if (!roomState || roomState.hostId !== playerId || allPlayers.length < 3) return;
    const next = startNewRound(roomState, allPlayers);
    broadcastState(next);
  };

  const handleTogglePause = () => {
    if (!roomState || roomState.hostId !== playerId) return;
    if (roomState.phase === 'playing') {
      broadcastState({
        ...roomState,
        phase: 'paused',
        remainingSecondsAtPause: getRemainingSeconds(roomState),
        updatedAt: Date.now(),
      });
    } else if (roomState.phase === 'paused') {
      const rem = roomState.remainingSecondsAtPause ?? roomState.durationSeconds;
      const elapsed = Math.max(0, roomState.durationSeconds - rem);
      broadcastState({
        ...roomState,
        phase: 'playing',
        startedAt: Date.now() - elapsed * 1000,
        remainingSecondsAtPause: null,
        updatedAt: Date.now(),
      });
    }
  };

  const handleOpenVoting = () => {
    if (!roomState || roomState.hostId !== playerId) return;
    if (roomState.phase !== 'playing' && roomState.phase !== 'paused') return;
    broadcastState({
      ...roomState,
      phase: 'voting',
      remainingSecondsAtPause: getRemainingSeconds(roomState),
      lastVoteOutcome: null,
      updatedAt: Date.now(),
    });
  };

  const handleCastVote = (targetPlayerId: string) => {
    if (!roomState || targetPlayerId === playerId) return;
    const eliminated = roomState.eliminatedPlayerIds ?? [];
    if (
      roomState.lastVoteOutcome !== null ||
      eliminated.includes(playerId) ||
      (targetPlayerId !== VOTE_NOBODY_ID && eliminated.includes(targetPlayerId))
    ) {
      return;
    }

    if (roomState.hostId === playerId) {
      broadcastState({
        ...roomState,
        votes: { ...roomState.votes, [playerId]: targetPlayerId },
        updatedAt: Date.now(),
      });
    } else {
      // Optimistic local update + send to host
      setRoomState((prev) =>
        prev
          ? { ...prev, votes: { ...prev.votes, [playerId]: targetPlayerId } }
          : prev
      );
      void sessionRef.current?.send({
        type: 'cast_vote',
        voterId: playerId,
        targetId: targetPlayerId,
      });
    }
  };

  const handleSpyGuessLocation = (locationId: string) => {
    if (!roomState) return;
    if (roomState.hostId === playerId) {
      const next = evaluateSpyGuess(roomState, playerId, locationId);
      broadcastState(next);
    } else {
      void sessionRef.current?.send({
        type: 'spy_guess',
        spyId: playerId,
        locationId,
      });
    }
  };

  const handleFinalizeVotes = () => {
    if (!roomState || roomState.hostId !== playerId) return;
    const eliminated = roomState.eliminatedPlayerIds ?? [];
    const activePlayers = allPlayers.filter((p) => !eliminated.includes(p.id));
    const outcome = evaluateVotesMap(roomState.votes, activePlayers, roomState.spyId);

    // Game ONLY ends when Civis catch the Infiltrado (or when Infiltrado guesses the location)
    if (outcome.type === 'eliminated_spy') {
      broadcastState({
        ...roomState,
        phase: 'ended',
        remainingSecondsAtPause: getRemainingSeconds(roomState),
        lastVoteOutcome: outcome,
        result: {
          winner: 'civilians',
          accusedPlayerId: outcome.eliminatedPlayerId,
          reason: outcome.summary,
          endedAt: Date.now(),
        },
        updatedAt: Date.now(),
      });
      return;
    }

    const nextEliminated =
      outcome.type === 'eliminated_civilian' && outcome.eliminatedPlayerId
        ? [...eliminated, outcome.eliminatedPlayerId]
        : eliminated;

    broadcastState({
      ...roomState,
      phase: 'voting',
      remainingSecondsAtPause: getRemainingSeconds(roomState),
      eliminatedPlayerIds: nextEliminated,
      lastVoteOutcome: outcome,
      updatedAt: Date.now(),
    });
  };

  const handleContinueAfterVote = () => {
    if (!roomState || roomState.hostId !== playerId) return;
    const eliminated = roomState.eliminatedPlayerIds ?? [];
    const activePlayers = allPlayers.filter((p) => !eliminated.includes(p.id));
    const currentFirstStillActive = activePlayers.some(
      (p) => p.id === roomState.firstPlayerId
    );
    const nextFirstPlayerId = currentFirstStillActive
      ? roomState.firstPlayerId
      : activePlayers[0]?.id ?? roomState.firstPlayerId;

    broadcastState({
      ...roomState,
      phase: 'playing',
      votingRoundNumber: (roomState.votingRoundNumber ?? 1) + 1,
      startedAt: Date.now(),
      remainingSecondsAtPause: null,
      firstPlayerId: nextFirstPlayerId,
      votes: {},
      lastVoteOutcome: null,
      updatedAt: Date.now(),
    });
  };

  const handleReturnToLobby = () => {
    if (!roomState || roomState.hostId !== playerId) return;
    broadcastState({
      ...roomState,
      phase: 'lobby',
      votingRoundNumber: 1,
      startedAt: null,
      remainingSecondsAtPause: null,
      votes: {},
      eliminatedPlayerIds: [],
      lastVoteOutcome: null,
      result: null,
      updatedAt: Date.now(),
    });
  };

  const handleArtUpdated = (entries: Record<string, CardArtEntry>) => {
    setLocalArtEntries(entries);
    if (roomCode) {
      broadcastRemoteArt(entries);
    }
  };

  return (
    <div className="dossier-grain min-h-[100dvh] bg-[#080D14] text-[#EDF2F4]">
      {isPassAndPlay ? (
        <PassAndPlayView
          customArtUrls={mergedArtUrls}
          onExit={() => setIsPassAndPlay(false)}
          onOpenArtStudio={() => setIsArtStudioOpen(true)}
        />
      ) : !roomCode || !roomState ? (
        <HomeView
          initialRoomCode={initialUrlCode}
          initialPlayerName={playerName}
          isSupabaseConfigured={isSupabaseConfigured}
          customArtCount={Object.keys(localArtEntries).length}
          spyArtUrl={mergedArtUrls[SPY_CARD_ID]}
          cardBackUrl={mergedArtUrls[CARD_BACK_ID]}
          onCreateRoom={handleCreateRoom}
          onJoinRoom={handleJoinRoom}
          onStartPassAndPlay={() => setIsPassAndPlay(true)}
          onOpenArtStudio={() => setIsArtStudioOpen(true)}
          onOpenSupabaseConfig={() => setIsSupabaseModalOpen(true)}
        />
      ) : roomState.phase === 'lobby' ? (
        <LobbyView
          roomState={roomState}
          players={allPlayers}
          currentPlayerId={playerId}
          connectionStatus={connectionStatus}
          connectionDetail={connectionDetail}
          transportMode={transportMode}
          customArtCount={Object.keys(localArtEntries).length}
          onStartGame={handleStartGame}
          onChangeDuration={handleChangeDuration}
          onToggleLocation={handleToggleLocation}
          onSelectLocations={handleSelectLocations}
          onAddBot={handleAddBot}
          onRemoveBot={handleRemoveBot}
          onLeaveRoom={handleLeaveRoom}
          onOpenArtStudio={() => setIsArtStudioOpen(true)}
          onOpenSupabaseConfig={() => setIsSupabaseModalOpen(true)}
        />
      ) : (
        <GameView
          roomState={roomState}
          players={allPlayers}
          currentPlayerId={playerId}
          customArtUrls={mergedArtUrls}
          onTogglePause={handleTogglePause}
          onOpenVoting={handleOpenVoting}
          onCastVote={handleCastVote}
          onSpyGuessLocation={handleSpyGuessLocation}
          onFinalizeVotes={handleFinalizeVotes}
          onContinueAfterVote={handleContinueAfterVote}
          onNewRound={handleStartGame}
          onReturnToLobby={handleReturnToLobby}
          onLeaveRoom={handleLeaveRoom}
          onOpenArtStudio={() => setIsArtStudioOpen(true)}
        />
      )}

      <CardArtStudioModal
        isOpen={isArtStudioOpen}
        onClose={() => setIsArtStudioOpen(false)}
        artEntries={localArtEntries}
        onArtUpdated={handleArtUpdated}
      />

      <SupabaseConfigModal
        isOpen={isSupabaseModalOpen}
        onClose={() => setIsSupabaseModalOpen(false)}
        onCredentialsSaved={() => setSupabaseVersion((v) => v + 1)}
      />
    </div>
  );
}

export default App;
