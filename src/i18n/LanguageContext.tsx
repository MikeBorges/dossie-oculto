import React, { createContext, useContext, useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import {
  LANGUAGE_LABELS,
  TRANSLATIONS,
  type Language,
  type Translations,
} from './translations';

const LANG_STORAGE_KEY = 'dossie_oculto_lang_v1';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'pt',
  setLang: () => {},
  t: TRANSLATIONS.pt,
});

function loadInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'pt' || saved === 'en' || saved === 'es') {
      return saved;
    }
  } catch {
    // Ignore storage error
  }
  return 'pt';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(loadInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage error
    }
  };

  useEffect(() => {
    const meta = LANGUAGE_LABELS[lang];
    document.documentElement.lang = meta.htmlLang;
    document.title = TRANSLATIONS[lang].pageTitle;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

interface LanguageSwitcherProps {
  compact?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ compact = false }) => {
  const { lang, setLang } = useLanguage();
  const options: Language[] = ['pt', 'en', 'es'];

  return (
    <div
      className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-[#0E1622] border border-[#56B8C9]/24 shrink-0"
      role="group"
      aria-label="Language / Idioma"
    >
      {!compact && <Globe className="w-3.5 h-3.5 text-[#7BD3E2] ml-1.5 mr-0.5 hidden sm:block" />}
      {options.map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            id={`btn-lang-${code}`}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            title={LANGUAGE_LABELS[code].name}
            className={`px-2 py-1 rounded-lg font-mono-code text-[11px] font-bold tracking-wider transition-colors ${
              active
                ? 'bg-[#56B8C9] text-[#071018]'
                : 'text-[#93A6B8] hover:text-white'
            }`}
          >
            {LANGUAGE_LABELS[code].code}
          </button>
        );
      })}
    </div>
  );
};
