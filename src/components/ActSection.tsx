import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function ActSection({ children, id, className = "" }: { children: React.ReactNode, id?: string, className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={`relative z-10 max-w-[680px] mx-auto px-6 py-24 md:py-32 w-full ${className}`}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}
