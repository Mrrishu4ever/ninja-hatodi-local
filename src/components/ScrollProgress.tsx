import { useState, useEffect } from 'react';
import { useScroll, motion, useReducedMotion } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-primary origin-left z-50"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
