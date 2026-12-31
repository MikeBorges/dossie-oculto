import React, { useState } from 'react';
import { X, Check, Database, Copy, Unplug } from 'lucide-react';
import {
  getSavedSupabaseCredentials,
  saveSupabaseCredentials,
} from '../lib/supabase';

interface SupabaseConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCredentialsSaved: () => void;
}

const STORAGE_SQL = `insert into storage.buckets (id, name, public)
values ('card-art', 'card-art', true)
on conflict (id) do nothing;

create policy "card_art_public_read" on storage.objects
for select to anon, authenticated using (bucket_id = 'card-art');

create policy "card_art_public_insert" on storage.objects
for insert to anon, authenticated with check (bucket_id = 'card-art');

create policy "card_art_public_update" on storage.objects
for update to anon, authenticated
using (bucket_id = 'card-art') with check (bucket_id = 'card-art');`;

export const SupabaseConfigModal: React.FC<SupabaseConfigModalProps> = ({
  isOpen,
  onClose,
  onCredentialsSaved,
}) => {
  const existing = getSavedSupabaseCredentials();
  const [url, setUrl] = useState(existing?.url ?? '');
  const [publishableKey, setPublishableKey] = useState(existing?.publishableKey ?? '');
  const [error, setError] = useState('');
  const [copiedSql, setCopiedSql] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim().startsWith('https://') || !publishableKey.trim()) {
      setError('Informe uma URL válida (https://...) e a chave Publishable/Anon do Supabase.');
      return;
    }
    setError('');
    saveSupabaseCredentials({ url, publishableKey });
    onCredentialsSaved();
    onClose();
  };

  const handleDisconnect = () => {
    saveSupabaseCredentials(null);
    setUrl('');
    setPublishableKey('');
    onCredentialsSaved();
    onClose();
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(STORAGE_SQL);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Configurar Supabase Realtime"
    >
      <div className="w-full sm:max-w-lg deco-panel rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[90dvh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#56B8C9]/16">
          <div className="flex items-center gap-2.5">
            <Database className="w-4 h-4 text-[#56B8C9]" />
            <h2 className="font-display text-lg font-semibold text-[#EDF2F4]">
              Supabase Realtime
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="p-1.5 rounded-lg text-[#93A6B8] hover:text-[#EDF2F4] hover:bg-[#142030]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-5 overflow-y-auto space-y-4">
          <p className="text-xs text-[#93A6B8] leading-relaxed">
            Conecte seu projeto Supabase para sincronizar salas, presença de jogadores, sorteio de papéis e timer entre celulares pela internet. Sem credenciais, o app funciona no <strong className="text-[#EDF2F4]">Modo Local (multi-abas)</strong>.
          </p>

          <div>
            <label htmlFor="supabase-url" className="block text-xs font-medium text-[#93A6B8] mb-1.5">
              Project URL
            </label>
            <input
              id="supabase-url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://seu-projeto.supabase.co"
              className="w-full rounded-xl bg-[#080D14] border border-[#56B8C9]/22 px-3.5 py-2.5 text-sm text-[#EDF2F4] placeholder:text-[#93A6B8]/40 focus:outline-none focus:border-[#56B8C9]"
            />
          </div>

          <div>
            <label htmlFor="supabase-key" className="block text-xs font-medium text-[#93A6B8] mb-1.5">
              Publishable Key (<code className="font-mono-code text-[11px]">sb_publishable_...</code> ou anon)
            </label>
            <input
              id="supabase-key"
              type="text"
              value={publishableKey}
              onChange={(e) => setPublishableKey(e.target.value)}
              placeholder="sb_publishable_..."
              className="w-full rounded-xl bg-[#080D14] border border-[#56B8C9]/22 px-3.5 py-2.5 text-sm font-mono-code text-[#EDF2F4] placeholder:text-[#93A6B8]/40 focus:outline-none focus:border-[#56B8C9]"
            />
          </div>

          {error && (
            <p className="text-xs text-[#EB7B73] bg-[#C9433B]/15 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          <div className="rounded-xl bg-[#080D14] border border-[#56B8C9]/18 p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#7BD3E2]">
                SQL Opcional · Bucket 2:3 (Storage)
              </span>
              <button
                type="button"
                onClick={handleCopySql}
                className="inline-flex items-center gap-1 text-[11px] text-[#93A6B8] hover:text-[#EDF2F4]"
              >
                {copiedSql ? <Check className="w-3.5 h-3.5 text-[#4B9B78]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedSql ? 'Copiado' : 'Copiar SQL'}
              </button>
            </div>
            <pre className="text-[11px] font-mono-code text-[#93A6B8]/85 overflow-x-auto leading-relaxed">
              {STORAGE_SQL}
            </pre>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            {existing ? (
              <button
                type="button"
                onClick={handleDisconnect}
                className="inline-flex items-center gap-1.5 text-xs text-[#EB7B73] hover:text-[#EDF2F4] px-3 py-2.5 rounded-xl bg-[#142030]"
              >
                <Unplug className="w-3.5 h-3.5" />
                Usar modo local
              </button>
            ) : (
              <span />
            )}

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#3899AB] to-[#56B8C9] text-[#071018] font-semibold text-sm hover:brightness-110 transition-all"
            >
              Salvar e conectar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
