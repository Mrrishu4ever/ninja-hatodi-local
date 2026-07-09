import React, { createContext, useContext, useEffect, useState } from 'react';

type Lang = 'EN' | 'HI' | 'BOTH';

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'BOTH',
  setLang: () => {},
});

export const useLanguage = () => useContext(LanguageContext);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('BOTH');

  useEffect(() => {
    const saved = localStorage.getItem('lang-pref') as Lang;
    if (saved && ['EN', 'HI', 'BOTH'].includes(saved)) {
      setLang(saved);
    }
  }, []);

  const handleSetLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem('lang-pref', l);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: handleSetLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center bg-background/50 backdrop-blur-md rounded-full border border-border/50 p-1 text-[10px] font-sans tracking-widest font-medium">
      {(['EN', 'HI', 'BOTH'] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-3 py-1.5 rounded-full transition-colors ${
            lang === l 
              ? 'bg-primary/10 text-primary' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
          aria-label={`Set language to ${l}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
