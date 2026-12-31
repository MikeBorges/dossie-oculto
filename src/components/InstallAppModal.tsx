import React, { useEffect, useState } from 'react';
import {
  X,
  Share,
  PlusSquare,
  MoreVertical,
  Download,
  Smartphone,
  CheckCircle2,
} from 'lucide-react';
import infiltradoIcon from '../assets/infiltrado-icon.webp?inline';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDismissForever: () => void;
}

function detectPlatform(): 'ios' | 'android' | 'other' {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent || '';
  if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    return 'ios';
  }
  if (/Android/i.test(ua)) {
    return 'android';
  }
  return 'other';
}

export function isRunningStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const standaloneMedia =
    window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone =
    'standalone' in window.navigator &&
    Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
  return standaloneMedia || iosStandalone;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({
  isOpen,
  onClose,
  onDismissForever,
}) => {
  const [platform] = useState<'ios' | 'android' | 'other'>(detectPlatform);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installedNow, setInstalledNow] = useState(false);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setInstalledNow(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  if (!isOpen) return null;

  const handleNativeAndroidInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setInstalledNow(true);
    }
    setDeferredPrompt(null);
  };

  return (
    <div
      id="install-app-modal"
      className="fixed inset-0 z-50 bg-black/84 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Como adicionar Dossiê Oculto à Tela Inicial"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl deco-panel deco-corners rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[92dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-[#56B8C9]/18 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={infiltradoIcon}
              alt="Ícone Dossiê Oculto"
              className="w-11 h-11 rounded-xl object-cover border border-[#D8A856]/45 shrink-0 shadow-lg"
            />
            <div className="min-w-0">
              <p className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#F6CE82]">
                Acesso Rápido no Celular
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-tight mt-0.5">
                Deixe o jogo na Tela Principal
              </h2>
            </div>
          </div>
          <button
            id="btn-close-install-modal"
            type="button"
            onClick={onClose}
            aria-label="Fechar aviso de instalação"
            className="p-2 rounded-xl text-[#93A6B8] hover:text-white hover:bg-[#142030] shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body: 2 Ways (iOS + Android) */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <p className="text-xs sm:text-sm text-[#B5C6D6] leading-relaxed">
            Adicione o <strong className="text-white">Dossiê Oculto</strong> como um aplicativo no seu celular para abrir em tela cheia com um toque — veja as <strong className="text-[#7BD3E2]">2 formas</strong> abaixo:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {/* Method 1: iPhone / iOS */}
            <div
              className={`rounded-2xl p-4 border space-y-3 ${
                platform === 'ios'
                  ? 'bg-[#0E1926] border-[#D8A856]/55'
                  : 'bg-[#080D14]/90 border-[#56B8C9]/22'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#F6CE82]" />
                  <h3 className="font-display text-base font-bold text-white">
                    1. iPhone (iOS · Safari)
                  </h3>
                </div>
                {platform === 'ios' && (
                  <span className="font-mono-code text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#D8A856]/20 text-[#F6CE82] font-bold">
                    Seu aparelho
                  </span>
                )}
              </div>

              <ol className="space-y-2.5 text-xs text-[#D5E3EC] leading-snug">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#142030] border border-[#56B8C9]/35 text-[#7BD3E2] font-mono-code text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Abra este site no <strong className="text-white">Safari</strong> e toque no botão{' '}
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#142030] border border-[#56B8C9]/30 text-[#7BD3E2] font-semibold">
                      <Share className="w-3 h-3" /> Compartilhar
                    </span>{' '}
                    na barra inferior.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#142030] border border-[#56B8C9]/35 text-[#7BD3E2] font-mono-code text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Role as opções para baixo e toque em{' '}
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#142030] border border-[#56B8C9]/30 text-white font-semibold">
                      <PlusSquare className="w-3 h-3 text-[#F6CE82]" /> Adicionar à Tela de Início
                    </span>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#142030] border border-[#56B8C9]/35 text-[#7BD3E2] font-mono-code text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Toque em <strong className="text-[#F6CE82]">Adicionar</strong> no canto superior direito e pronto!
                  </span>
                </li>
              </ol>
            </div>

            {/* Method 2: Android */}
            <div
              className={`rounded-2xl p-4 border space-y-3 ${
                platform === 'android'
                  ? 'bg-[#0E1926] border-[#56B8C9]/60'
                  : 'bg-[#080D14]/90 border-[#56B8C9]/22'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#56B8C9]" />
                  <h3 className="font-display text-base font-bold text-white">
                    2. Android (Chrome)
                  </h3>
                </div>
                {platform === 'android' && (
                  <span className="font-mono-code text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#56B8C9]/20 text-[#7BD3E2] font-bold">
                    Seu aparelho
                  </span>
                )}
              </div>

              {installedNow ? (
                <div className="rounded-xl bg-[#4B9B78]/18 border border-[#4B9B78]/45 p-3 flex items-center gap-2 text-xs text-white font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#6FD3A6] shrink-0" />
                  Dossiê Oculto instalado na sua Tela Inicial!
                </div>
              ) : deferredPrompt ? (
                <button
                  id="btn-native-android-install"
                  type="button"
                  onClick={() => void handleNativeAndroidInstall()}
                  className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#3899AB] to-[#56B8C9] text-[#071018] font-bold text-xs inline-flex items-center justify-center gap-1.5 hover:brightness-110"
                >
                  <Download className="w-3.5 h-3.5" />
                  Instalar Agora em 1 Toque
                </button>
              ) : null}

              <ol className="space-y-2.5 text-xs text-[#D5E3EC] leading-snug">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#142030] border border-[#56B8C9]/35 text-[#7BD3E2] font-mono-code text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Abra no <strong className="text-white">Google Chrome</strong> e toque nos{' '}
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#142030] border border-[#56B8C9]/30 text-[#7BD3E2] font-semibold">
                      <MoreVertical className="w-3 h-3" /> 3 pontinhos
                    </span>{' '}
                    no canto superior direito.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#142030] border border-[#56B8C9]/35 text-[#7BD3E2] font-mono-code text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Toque em{' '}
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#142030] border border-[#56B8C9]/30 text-white font-semibold">
                      <Download className="w-3 h-3 text-[#56B8C9]" /> Adicionar à tela inicial
                    </span>{' '}
                    (ou <em>Instalar aplicativo</em>).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#142030] border border-[#56B8C9]/35 text-[#7BD3E2] font-mono-code text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Confirme em <strong className="text-[#7BD3E2]">Instalar / Adicionar</strong> — o ícone aparecerá na sua tela principal!
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 border-t border-[#56B8C9]/16 bg-[#080D14]/65 flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0">
          <button
            id="btn-dismiss-install-forever"
            type="button"
            onClick={onDismissForever}
            className="text-xs text-[#93A6B8] hover:text-white underline underline-offset-4 decoration-[#56B8C9]/35 order-2 sm:order-1"
          >
            Não mostrar novamente
          </button>
          <button
            id="btn-install-modal-play"
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#C89643] to-[#DFB262] text-[#080D14] font-bold text-xs sm:text-sm hover:brightness-110 transition-all order-1 sm:order-2"
          >
            Entendi, ir para o jogo
          </button>
        </div>
      </div>
    </div>
  );
};
