import React from 'react';
import { useReducedMotion } from 'framer-motion';

export function GlitchTitle({ text, className = "" }: { text: string, className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <h2 className={`font-serif text-3xl md:text-5xl font-bold tracking-wider ${className}`}>{text}</h2>;
  }

  return (
    <h2 
      className={`font-serif text-3xl md:text-5xl font-bold tracking-wider glitch-text ${className}`}
      data-text={text}
    >
      {text}
    </h2>
  );
}
