'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen"
    >
      {/* Top Cyber curtain sweep transition effect */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        style={{ originY: 0 }}
        className="fixed inset-0 z-[9000] bg-gradient-to-b from-cyber-purple-deep via-cyber-bg to-cyber-bg pointer-events-none border-b-2 border-cyber-cyan/80 shadow-[0_0_30px_#00F5FF]"
      />

      {children}
    </motion.div>
  );
}
