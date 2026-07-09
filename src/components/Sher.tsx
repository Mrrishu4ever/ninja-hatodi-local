import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from './LanguageToggle';

interface SherProps {
  hi: string[];
  en: string[];
  isUrduFont?: boolean;
}

export function Sher({ hi, en, isUrduFont = false }: SherProps) {
  const { lang } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const instant = {
    hidden: { opacity: 1, y: 0 },
    show: { opacity: 1, y: 0 }
  };

  const renderLines = (lines: string[], isHi: boolean) => (
    <motion.div 
      className={`flex flex-col gap-2 ${isHi && isUrduFont ? 'font-urdu text-right leading-loose text-2xl md:text-3xl' : 'font-serif italic text-xl md:text-2xl text-center leading-relaxed'}`}
      variants={shouldReduceMotion ? instant : item}
    >
      {lines.map((line, i) => (
        <span key={i}>{line}</span>
      ))}
    </motion.div>
  );

  return (
    <div className="relative py-24 my-12 flex justify-center items-center w-full">
      {/* Ink bleed background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 md:w-96 md:h-96 rounded-[100%] bg-primary/5 blur-3xl transform -rotate-12 scale-y-50"></div>
      </div>
      
      <motion.div
        className="relative z-10 w-full max-w-lg mx-auto text-primary"
        variants={shouldReduceMotion ? instant : container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-20%" }}
      >
        <div className="flex flex-col gap-8">
          {(lang === 'HI' || lang === 'BOTH') && renderLines(hi, true)}
          
          {lang === 'BOTH' && (
            <div className="w-12 h-[1px] bg-primary/30 mx-auto my-2" />
          )}
          
          {(lang === 'EN' || lang === 'BOTH') && renderLines(en, false)}
        </div>
      </motion.div>
    </div>
  );
}

interface ProseProps {
  hi: string;
  en: string;
}

export function Prose({ hi, en }: ProseProps) {
  const { lang } = useLanguage();
  
  return (
    <div className="flex flex-col gap-6 font-body text-lg md:text-xl leading-relaxed text-foreground/90">
      {(lang === 'HI' || lang === 'BOTH') && (
        <p className="whitespace-pre-line">{hi}</p>
      )}
      
      {(lang === 'EN' || lang === 'BOTH') && (
        <p className={`whitespace-pre-line ${lang === 'BOTH' ? 'text-muted-foreground mt-4' : ''}`}>
          {en}
        </p>
      )}
    </div>
  );
}
