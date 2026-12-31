import React, { useState } from 'react';
import {
  ArrowRight,
  Plus,
  Image as ImageIcon,
  Database,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Smartphone,
} from 'lucide-react';
import { normalizeRoomCode } from '../lib/gameEngine';
import { DEFAULT_CARD_BACK_ART, DEFAULT_SPY_ART } from '../data/locations';

interface HomeViewProps {
  initialRoomCode: string;
  initialPlayerName: string;
  isSupabaseConfigured: boolean;
  customArtCount: number;
  spyArtUrl?: string;
  cardBackUrl?: string;
  onCreateRoom: (playerName: string) => void;
  onJoinRoom: (playerName: string, roomCode: string) => void;
  onStartPassAndPlay: () => void;
  onOpenArtStudio: () => void;
  onOpenSupabaseConfig: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  initialRoomCode,
  initialPlayerName,
  isSupabaseConfigured,
  customArtCount,
  spyArtUrl,
  cardBackUrl,
  onCreateRoom,
  onJoinRoom,
  onStartPassAndPlay,
  onOpenArtStudio,
  onOpenSupabaseConfig,
}) => {
  const [name, setName] = useState(initialPlayerName);
  const [code, setCode] = useState(initialRoomCode);
  const [error, setError] = useState('');
  const [showRules, setShowRules] = useState(false);

  const validateName = (): string | null => {
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError('Digite seu codinome (pelo menos 2 letras) para continuar.');
      return null;
    }
    setError('');
    return trimmed;
  };

  const handleCreate = () => {
    const validName = validateName();
    if (!validName) return;
    onCreateRoom(validName);
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const validName = validateName();
    if (!validName) return;
    const normalized = normalizeRoomCode(code);
    if (normalized.length < 4) {
      setError('Informe um código de sala válido (4 a 6 caracteres).');
      return;
    }
    onJoinRoom(validName, normalized);
  };

  return (
    <main className="min-h-[100dvh] flex flex-col justify-between px-4 py-6 sm:py-10 max-w-5xl mx-auto">
      {/* Top Art Deco Bar */}
      <header className="flex items-center justify-between gap-2 pb-4 border-b border-[#56B8C9]/15">
        <div className="flex items-center gap-2.5">
          {/* Engraved Eye Emblem matching the Card Back */}
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0E1622] border border-[#56B8C9]/35">
            <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none">
              <path
                d="M4 16 Q16 7 28 16 Q16 25 4 16 Z"
                stroke="#56B8C9"
                strokeWidth="1.8"
              />
              <circle cx="16" cy="16" r="3.4" fill="#D8A856" />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="block font-mono-code text-[10px] uppercase tracking-[0.26em] text-[#7BD3E2]">
              Arquivo 30
            </span>
            <span className="block text-[11px] text-[#93A6B8]">
              Edição Colecionador
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-home-art-studio"
            type="button"
            onClick={onOpenArtStudio}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0E1622] border border-[#56B8C9]/22 text-xs font-medium text-[#EDF2F4] hover:border-[#56B8C9]/55 transition-colors"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#56B8C9]" />
            <span>Cartas 2:3</span>
            {customArtCount > 0 && (
              <span className="font-mono-code text-[10px] bg-[#D8A856]/20 text-[#D8A856] px-1.5 py-0.5 rounded">
                {customArtCount}
              </span>
            )}
          </button>

          <button
            id="btn-home-supabase"
            type="button"
            onClick={onOpenSupabaseConfig}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0E1622] border border-[#56B8C9]/20 text-xs font-medium text-[#93A6B8] hover:text-[#EDF2F4] hover:border-[#56B8C9]/45 transition-colors"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isSupabaseConfigured ? 'bg-[#4B9B78]' : 'bg-[#D8A856]'
              }`}
            />
            <Database className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {isSupabaseConfigured ? 'Supabase Online' : 'Supabase'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content Split */}
      <section className="my-auto py-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        {/* Left: Editorial Title + Art Deco Entry Panel */}
        <div className="md:col-span-7 space-y-6">
          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-[0.28em] text-[#D8A856] mb-2">
              Dedução Social · 30 Cenários · 240 Papéis
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-[#EDF2F4] leading-[1.06]">
              Infiltrado
            </h1>
            <p className="text-sm sm:text-base text-[#93A6B8] mt-3 leading-relaxed max-w-md">
              Um jogo multiplayer de investigação e dedução social. Todos conhecem o local secreto e sua função — exceto o <strong className="text-[#EDF2F4] font-semibold">Infiltrado</strong>.
            </p>
          </div>

          {/* Engraved Entry Panel */}
          <div className="deco-panel deco-corners rounded-2xl p-5 sm:p-6 space-y-4">
            <div>
              <label
                htmlFor="input-player-name"
                className="block font-mono-code text-[11px] uppercase tracking-[0.18em] text-[#7BD3E2] mb-1.5"
              >
                Seu Codinome
              </label>
              <input
                id="input-player-name"
                type="text"
                maxLength={22}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Ex.: Agente Silva"
                autoComplete="nickname"
                className="w-full rounded-xl bg-[#080D14] border border-[#56B8C9]/22 px-4 py-3 text-base text-[#EDF2F4] placeholder:text-[#93A6B8]/40 focus:outline-none focus:border-[#56B8C9]"
              />
            </div>

            {error && (
              <p className="text-xs text-[#EB7B73] bg-[#C9433B]/15 border border-[#C9433B]/30 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            <button
              id="btn-create-room"
              type="button"
              onClick={handleCreate}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#3899AB] to-[#56B8C9] text-[#071018] font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(86,184,201,0.25)] hover:brightness-110 active:scale-[0.99] transition-all"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              Criar Nova Sala
            </button>

            <div className="deco-divider py-0.5">
              <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#93A6B8]">
                ou entrar com código
              </span>
            </div>

            <form onSubmit={handleJoin} className="flex gap-2">
              <input
                id="input-room-code"
                type="text"
                inputMode="text"
                autoCapitalize="characters"
                maxLength={6}
                value={code}
                onChange={(e) => {
                  setCode(normalizeRoomCode(e.target.value));
                  if (error) setError('');
                }}
                placeholder="CÓDIGO"
                className="flex-1 min-w-0 rounded-xl bg-[#080D14] border border-[#56B8C9]/22 px-4 py-3 text-base font-mono-code tracking-[0.24em] text-center uppercase text-[#EDF2F4] placeholder:text-[#93A6B8]/40 placeholder:tracking-[0.14em] focus:outline-none focus:border-[#D8A856]"
              />
              <button
                id="btn-join-room"
                type="submit"
                className="px-5 py-3 rounded-xl bg-[#142030] border border-[#D8A856]/32 text-[#EDF2F4] font-semibold text-sm inline-flex items-center gap-1.5 hover:border-[#D8A856]/70 hover:bg-[#19283C] transition-colors shrink-0"
              >
                <span>Entrar</span>
                <ArrowRight className="w-4 h-4 text-[#D8A856]" />
              </button>
            </form>

            <div className="pt-2 border-t border-[#56B8C9]/14">
              <button
                id="btn-pass-and-play"
                type="button"
                onClick={onStartPassAndPlay}
                className="w-full py-3 px-4 rounded-xl bg-[#142030]/90 border border-[#D8A856]/38 text-[#EDF2F4] font-semibold text-sm flex items-center justify-center gap-2 hover:border-[#D8A856] hover:bg-[#1A293D] transition-all"
              >
                <Smartphone className="w-4 h-4 text-[#F6CE82]" />
                Jogar Localmente (1 Celular)
              </button>
            </div>
          </div>

          {/* Collapsible Complete Game Manual */}
          <div className="rounded-xl bg-[#0E1622]/85 border border-[#56B8C9]/20 overflow-hidden">
            <button
              id="btn-toggle-rules"
              type="button"
              onClick={() => setShowRules((v) => !v)}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left text-xs sm:text-sm font-semibold text-[#EDF2F4] hover:bg-[#142030]/60 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#D8A856]" />
                Manual do Jogo &amp; Regras
              </span>
              {showRules ? (
                <ChevronUp className="w-4 h-4 text-[#7BD3E2]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#7BD3E2]" />
              )}
            </button>
            {showRules && (
              <div className="px-4 pb-5 pt-3.5 text-xs text-[#B5C6D6] space-y-4 leading-relaxed border-t border-[#56B8C9]/16">
                <p className="text-[#EDF2F4]">
                  <strong className="text-[#F6CE82]">Infiltrado</strong> é um jogo de dedução social para <strong className="text-white">3 a 10 jogadores</strong>: todo mundo está no mesmo lugar secreto, menos uma pessoa tentando se passar por alguém dali.
                </p>

                <div className="space-y-1.5">
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#7BD3E2]">
                    1. Os Papéis
                  </h3>
                  <ul className="space-y-1 pl-3.5 list-disc marker:text-[#56B8C9]">
                    <li>
                      <strong className="text-white">Civis (a maioria):</strong> todos recebem o <strong className="text-white">mesmo Local Secreto</strong> (entre 30 cenários) e uma <strong className="text-white">Função</strong> específica daquele lugar.
                    </li>
                    <li>
                      <strong className="text-[#FF9B93]">Infiltrado (1 jogador):</strong> não sabe qual é o local secreto e precisa descobrir sem ser desmascarado.
                    </li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#7BD3E2]">
                    2. Rodada de Perguntas
                  </h3>
                  <ul className="space-y-1 pl-3.5 list-disc marker:text-[#56B8C9]">
                    <li>
                      O jogo sorteia quem começa perguntando e inicia o cronômetro (<strong className="text-white">5 a 8 minutos</strong>).
                    </li>
                    <li>
                      Um jogador faz uma pergunta sobre o lugar para outro (ex.: <em>“Você trabalha aqui ou está visitando?”</em>). Quem responde faz a próxima pergunta para outra pessoa.
                    </li>
                    <li>
                      <strong className="text-white">Dica:</strong> Civis devem provar que conhecem o lugar sem entregar o local de bandeja. O Infiltrado deve blefar e acompanhar a aba <strong className="text-white">Locais</strong> para deduzir o cenário.
                    </li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#7BD3E2]">
                    3. Rodada de Votação
                  </h3>
                  <ul className="space-y-1 pl-3.5 list-disc marker:text-[#56B8C9]">
                    <li>
                      Quando o tempo chega a <strong className="text-white">00:00</strong> (ou ao abrir votação antes), o jogo <strong className="text-white">não acaba</strong> — abre uma rodada de votação.
                    </li>
                    <li>
                      Cada jogador ativo vota em um suspeito ou clica em <strong className="text-[#7BD3E2]">Votar em Ninguém</strong>.
                    </li>
                    <li>
                      Uma pessoa <strong className="text-white">só sai</strong> se for a <strong className="text-white">única mais votada</strong> (tendo mais votos que qualquer outro jogador e mais votos que Ninguém).
                    </li>
                    <li>
                      Se a <strong className="text-white">maioria votar em Ninguém</strong> (mesmo que uma minoria vote em alguém específico) ou houver <strong className="text-white">empate</strong>, ninguém sai e começa uma nova rodada com o tempo reiniciado.
                    </li>
                    <li>
                      Se um <strong className="text-white">Civil inocente</strong> for o mais votado, ele sai da partida (não vota mais) e o jogo continua em uma nova rodada!
                    </li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#7BD3E2]">
                    4. Como o Jogo Termina
                  </h3>
                  <ul className="space-y-1 pl-3.5 list-disc marker:text-[#56B8C9]">
                    <li>
                      <strong className="text-[#6FD3A6]">Vitória dos Civis:</strong> quando eliminam o Infiltrado na votação <strong className="text-white">ou</strong> quando o Infiltrado arrisca um local e erra.
                    </li>
                    <li>
                      <strong className="text-[#FF9B93]">Vitória do Infiltrado:</strong> a qualquer momento (nas perguntas ou na votação), o Infiltrado pode arriscar o local secreto na aba Locais — se acertar, vence imediatamente!
                    </li>
                  </ul>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-[#56B8C9]/14">
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-[0.16em] text-[#F6CE82]">
                    Modos de Jogo
                  </h3>
                  <p>
                    <strong className="text-white">Online:</strong> crie uma sala, envie o link em <em>Convidar Amigos</em> e cada um vê a carta no próprio celular.
                  </p>
                  <p>
                    <strong className="text-white">1 Celular (Passa o Celular):</strong> cadastre os nomes no mesmo aparelho, veja as cartas passando o celular e vote na mesa ou em modo secreto.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Collector 2:3 Card Fan Matching the Site Design */}
        <div className="hidden md:flex md:col-span-5 justify-center items-center">
          <button
            type="button"
            onClick={onOpenArtStudio}
            className="relative w-[244px] h-[366px] group focus:outline-none"
            title="Abrir galeria e upload de cartas 2:3"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-[#56B8C9]/12 blur-3xl group-hover:bg-[#56B8C9]/20 transition-colors"
            />
            {/* Back Card Tilted Left */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-[#56B8C9]/38 -rotate-7 -translate-x-6 translate-y-2 transition-transform duration-500 group-hover:-rotate-11 group-hover:-translate-x-8">
              <img
                src={cardBackUrl || DEFAULT_CARD_BACK_ART}
                alt="Verso da carta"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Front Infiltrado Card Tilted Right */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_30px_65px_rgba(0,0,0,0.8)] ring-1 ring-[#D8A856]/35 rotate-4 translate-x-4 transition-transform duration-500 group-hover:rotate-7 group-hover:translate-x-7">
              <img
                src={spyArtUrl || DEFAULT_SPY_ART}
                alt="Carta do Infiltrado 2:3"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080D14]/96 via-[#080D14]/55 to-transparent p-4 text-left">
                <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#7BD3E2]">
                  32 Artes 2:3
                </span>
                <p className="font-display text-sm font-semibold text-[#EDF2F4] mt-0.5">
                  Explorar baralho completo →
                </p>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-4 border-t border-[#56B8C9]/12 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#93A6B8]/80">
        <span>30 locais ilustrados · 240 papéis · Otimizado para celular</span>
        <span className="font-mono-code text-[#7BD3E2]/85">
          {isSupabaseConfigured ? 'Supabase Realtime Ativo' : 'Modo Local Multi-Abas'}
        </span>
      </footer>
    </main>
  );
};
