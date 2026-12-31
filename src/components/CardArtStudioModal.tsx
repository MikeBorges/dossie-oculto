import React, { useRef, useState } from 'react';
import {
  X,
  Upload,
  RotateCcw,
  Maximize2,
  CheckCircle2,
  Image as ImageIcon,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { CARD_BACK_ID, LOCATIONS, SPY_CARD_ID } from '../data/locations';
import {
  clearAllCardArt,
  deleteCardArtEntry,
  matchFilenameToCardId,
  processImageFile,
} from '../lib/artStorage';
import type { CardArtEntry } from '../types/game';
import { LocationPosterArt } from './LocationPosterArt';

interface CardArtStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  artEntries: Record<string, CardArtEntry>;
  onArtUpdated: (entries: Record<string, CardArtEntry>) => void;
}

interface CardSlotItem {
  id: string;
  label: string;
  code: string;
  subtitle: string;
}

const ALL_SLOTS: CardSlotItem[] = [
  {
    id: SPY_CARD_ID,
    label: 'Carta do Infiltrado',
    code: 'INF',
    subtitle: 'Mostrada apenas ao infiltrado',
  },
  {
    id: CARD_BACK_ID,
    label: 'Verso da Carta',
    code: 'VRS',
    subtitle: 'Face oculta antes de revelar',
  },
  ...LOCATIONS.map((loc) => ({
    id: loc.id,
    label: loc.name,
    code: String(loc.number).padStart(2, '0'),
    subtitle: loc.category,
  })),
];

export const CardArtStudioModal: React.FC<CardArtStudioModalProps> = ({
  isOpen,
  onClose,
  artEntries,
  onArtUpdated,
}) => {
  const [isBulkDragOver, setIsBulkDragOver] = useState(false);
  const [dragOverSlotId, setDragOverSlotId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [busyCardId, setBusyCardId] = useState<string | null>(null);
  const [previewSlot, setPreviewSlot] = useState<CardSlotItem | null>(null);
  const [filterText, setFilterText] = useState('');

  const bulkInputRef = useRef<HTMLInputElement | null>(null);
  const singleInputRef = useRef<HTMLInputElement | null>(null);
  const pendingSingleCardId = useRef<string | null>(null);

  if (!isOpen) return null;

  const customCount = Object.keys(artEntries).length;

  const uploadForSlot = async (file: File, cardId: string) => {
    if (!file.type.startsWith('image/')) return;
    setBusyCardId(cardId);
    try {
      const entry = await processImageFile(file, cardId);
      const next = { ...artEntries, [cardId]: entry };
      onArtUpdated(next);
      const slot = ALL_SLOTS.find((s) => s.id === cardId);
      setStatusMessage(`Arte 2:3 aplicada em "${slot?.label ?? cardId}".`);
    } catch {
      setStatusMessage('Não foi possível processar esta imagem.');
    } finally {
      setBusyCardId(null);
    }
  };

  const handleBulkFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (fileArray.length === 0) return;

    const updated = { ...artEntries };
    let matched = 0;
    const unmatched: string[] = [];

    for (const file of fileArray) {
      const matchedId = matchFilenameToCardId(file.name);
      if (matchedId) {
        setBusyCardId(matchedId);
        try {
          const entry = await processImageFile(file, matchedId);
          updated[matchedId] = entry;
          matched += 1;
        } catch {
          unmatched.push(file.name);
        }
      } else {
        unmatched.push(file.name);
      }
    }

    setBusyCardId(null);
    onArtUpdated(updated);

    if (matched > 0 && unmatched.length === 0) {
      setStatusMessage(`${matched} ${matched === 1 ? 'arte associada' : 'artes associadas'} automaticamente!`);
    } else if (matched > 0) {
      setStatusMessage(
        `${matched} associada(s). Arraste manualmente para o card desejado: ${unmatched.slice(0, 3).join(', ')}${unmatched.length > 3 ? '...' : ''}.`
      );
    } else {
      setStatusMessage(
        'Nome não reconhecido automaticamente. Arraste o arquivo diretamente sobre o card 2:3 desejado abaixo ou renomeie como "01_museu.png", "infiltrado.png".'
      );
    }
  };

  const handleRemoveSlot = async (cardId: string) => {
    await deleteCardArtEntry(cardId);
    const next = { ...artEntries };
    delete next[cardId];
    onArtUpdated(next);
    setStatusMessage('Arte padrão restaurada.');
  };

  const handleClearAll = async () => {
    await clearAllCardArt();
    onArtUpdated({});
    setStatusMessage('Todas as artes voltaram ao padrão.');
  };

  const visibleSlots = ALL_SLOTS.filter((slot) => {
    if (!filterText.trim()) return true;
    const q = filterText.toLowerCase();
    return (
      slot.label.toLowerCase().includes(q) ||
      slot.code.toLowerCase().includes(q) ||
      slot.subtitle.toLowerCase().includes(q)
    );
  });

  const getCustomUrl = (cardId: string) =>
    artEntries[cardId]?.dataUrl || artEntries[cardId]?.remoteUrl;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/82 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Estúdio de Artes 2:3 das Cartas"
    >
      <div className="w-full sm:max-w-5xl deco-panel rounded-t-2xl sm:rounded-2xl shadow-2xl h-[92dvh] sm:h-[88dvh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-[#56B8C9]/16 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-[#56B8C9]" />
              <h2 className="font-display text-lg sm:text-xl font-semibold text-[#EDF2F4]">
                Galeria & Upload de Cartas (2:3)
              </h2>
            </div>
            <p className="text-xs text-[#93A6B8] mt-0.5">
              Arraste suas artes verticais 2:3 em lote ou solte diretamente sobre qualquer um dos 30 cenários, Infiltrado ou Verso.
            </p>
          </div>
          <button
            id="btn-close-art-studio"
            type="button"
            onClick={onClose}
            aria-label="Fechar estúdio de cartas"
            className="p-2 rounded-xl text-[#93A6B8] hover:text-[#EDF2F4] hover:bg-[#142030]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-5">
          {/* Bulk Drag & Drop Zone */}
          <div
            id="bulk-art-dropzone"
            onDragOver={(e) => {
              e.preventDefault();
              setIsBulkDragOver(true);
            }}
            onDragLeave={() => setIsBulkDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsBulkDragOver(false);
              if (e.dataTransfer.files?.length) {
                void handleBulkFiles(e.dataTransfer.files);
              }
            }}
            onClick={() => bulkInputRef.current?.click()}
            className={`rounded-2xl border-2 border-dashed p-5 text-center transition-colors cursor-pointer ${
              isBulkDragOver
                ? 'border-[#56B8C9] bg-[#56B8C9]/12'
                : 'border-[#56B8C9]/25 bg-[#080D14]/75 hover:border-[#56B8C9]/60'
            }`}
          >
            <input
              ref={bulkInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) {
                  void handleBulkFiles(e.target.files);
                  e.target.value = '';
                }
              }}
            />
            <input
              ref={singleInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                const targetId = pendingSingleCardId.current;
                if (file && targetId) {
                  void uploadForSlot(file, targetId);
                }
                e.target.value = '';
              }}
            />

            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#142030] border border-[#56B8C9]/25 text-[#56B8C9] mb-2.5">
              <Upload className="w-5 h-5" />
            </div>
            <p className="text-sm font-semibold text-[#EDF2F4]">
              Arraste várias artes 2:3 aqui ou clique para selecionar
            </p>
            <p className="text-xs text-[#93A6B8] mt-1 max-w-xl mx-auto">
              Auto-detecção por nome ou número (ex.: <code className="font-mono-code text-[#7BD3E2]">01_museu.png</code>, <code className="font-mono-code text-[#7BD3E2]">infiltrado.jpg</code>, <code className="font-mono-code text-[#7BD3E2]">21_cruzeiro.webp</code>). Ou solte qualquer imagem diretamente sobre o card abaixo.
            </p>
          </div>

          {statusMessage && (
            <div className="flex items-center gap-2 text-xs text-[#EDF2F4] bg-[#142030] border border-[#56B8C9]/25 rounded-xl px-3.5 py-2.5">
              <Sparkles className="w-4 h-4 text-[#D8A856] shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Filter & Actions Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filtrar entre os 30 locais, Infiltrado ou Verso..."
              className="w-full sm:w-72 rounded-xl bg-[#080D14] border border-[#56B8C9]/20 px-3.5 py-2 text-sm text-[#EDF2F4] placeholder:text-[#93A6B8]/45 focus:outline-none focus:border-[#56B8C9]"
            />

            <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
              <span className="font-mono-code text-[#93A6B8]">
                {customCount} personalizada{customCount === 1 ? '' : 's'}
              </span>
              {customCount > 0 && (
                <button
                  type="button"
                  onClick={() => void handleClearAll()}
                  className="inline-flex items-center gap-1.5 text-[#EB7B73] hover:text-[#EDF2F4] px-2.5 py-1.5 rounded-lg bg-[#142030]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Restaurar padrão
                </button>
              )}
            </div>
          </div>

          {/* 2:3 Card Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 pb-6">
            {visibleSlots.map((slot) => {
              const entry = artEntries[slot.id];
              const isCustom = Boolean(entry);
              const isBusy = busyCardId === slot.id;
              const isOver = dragOverSlotId === slot.id;
              const ratio = entry ? entry.width / entry.height : null;
              const isGood23 = ratio !== null && Math.abs(ratio - 2 / 3) <= 0.08;

              return (
                <div
                  key={slot.id}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setDragOverSlotId(slot.id);
                  }}
                  onDragLeave={(e) => {
                    e.stopPropagation();
                    setDragOverSlotId((prev) => (prev === slot.id ? null : prev));
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setDragOverSlotId(null);
                    const file = e.dataTransfer.files?.[0];
                    if (file) {
                      void uploadForSlot(file, slot.id);
                    }
                  }}
                  className={`group flex flex-col rounded-xl bg-[#080D14] border transition-colors overflow-hidden ${
                    isOver
                      ? 'border-[#56B8C9] bg-[#56B8C9]/10'
                      : 'border-[#56B8C9]/16 hover:border-[#56B8C9]/45'
                  }`}
                >
                  {/* 2:3 Thumbnail */}
                  <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#0E1622]">
                    <LocationPosterArt
                      cardId={slot.id}
                      customUrl={getCustomUrl(slot.id)}
                    />

                    {/* Top badges */}
                    <div className="absolute top-2 inset-x-2 flex items-center justify-between gap-1">
                      <span className="font-mono-code text-[10px] font-semibold bg-[#080D14]/88 border border-[#56B8C9]/28 text-[#7BD3E2] px-2 py-0.5 rounded">
                        {slot.code}
                      </span>
                      {isCustom && (
                        <span
                          title={
                            isGood23
                              ? 'Proporção 2:3 ideal'
                              : 'Recortado automaticamente para 2:3'
                          }
                          className={`inline-flex items-center gap-1 font-mono-code text-[9px] px-1.5 py-0.5 rounded ${
                            isGood23
                              ? 'bg-[#4B9B78] text-[#071018]'
                              : 'bg-[#D8A856] text-[#080D14]'
                          }`}
                        >
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          2:3
                        </span>
                      )}
                    </div>

                    {/* Hover / Tap Overlay Controls */}
                    <div className="absolute inset-0 bg-[#080D14]/70 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                      <button
                        type="button"
                        onClick={() => {
                          pendingSingleCardId.current = slot.id;
                          singleInputRef.current?.click();
                        }}
                        className="w-full py-2 px-2.5 rounded-lg bg-[#56B8C9] text-[#071018] text-xs font-semibold flex items-center justify-center gap-1.5 hover:brightness-110"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        {isCustom ? 'Trocar arte' : 'Enviar 2:3'}
                      </button>

                      <div className="flex items-center gap-1.5 w-full">
                        <button
                          type="button"
                          onClick={() => setPreviewSlot(slot)}
                          className="flex-1 py-1.5 px-2 rounded-lg bg-[#142030] border border-[#56B8C9]/25 text-[#EDF2F4] text-[11px] font-medium flex items-center justify-center gap-1 hover:bg-[#1B2B40]"
                        >
                          <Maximize2 className="w-3 h-3" />
                          Ver
                        </button>
                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => void handleRemoveSlot(slot.id)}
                            title="Voltar ao padrão"
                            className="py-1.5 px-2 rounded-lg bg-[#142030] text-[#EB7B73] hover:bg-[#1B2B40]"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {isBusy && (
                      <div className="absolute inset-0 bg-[#080D14]/82 flex items-center justify-center text-xs font-mono-code text-[#7BD3E2]">
                        Processando...
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="px-2.5 py-2 flex items-center justify-between gap-1.5">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#EDF2F4] truncate">
                        {slot.label}
                      </p>
                      <p className="text-[10px] text-[#93A6B8]/75 truncate">
                        {isCustom ? entry.fileName : slot.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        pendingSingleCardId.current = slot.id;
                        singleInputRef.current?.click();
                      }}
                      aria-label={`Enviar imagem 2:3 para ${slot.label}`}
                      className="sm:hidden p-1.5 rounded-lg bg-[#142030] text-[#56B8C9] shrink-0"
                    >
                      <Upload className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full 2:3 Preview Lightbox */}
      {previewSlot && (
        <div
          className="fixed inset-0 z-[60] bg-black/88 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewSlot(null)}
        >
          <div
            className="w-full max-w-xs flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-[#56B8C9]/35">
              <LocationPosterArt
                cardId={previewSlot.id}
                customUrl={getCustomUrl(previewSlot.id)}
              />
            </div>
            <div className="text-center">
              <p className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#7BD3E2]">
                Carta {previewSlot.code} · Proporção 2:3
              </p>
              <h3 className="font-display text-xl font-semibold text-[#EDF2F4] mt-0.5">
                {previewSlot.label}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setPreviewSlot(null)}
              className="px-5 py-2 rounded-xl bg-[#142030] border border-[#56B8C9]/25 text-[#EDF2F4] text-sm font-medium hover:border-[#56B8C9]/55"
            >
              Fechar visualização
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
