'use client';

import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check touch screen
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const hoverable = target.closest('button, a, input, textarea, [data-cursor]');
      if (hoverable) {
        setIsHovered(true);
        const text = hoverable.getAttribute('data-cursor');
        setCursorText(text || '');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Small Glowing Center Pointer */}
      <div
        className="fixed top-0 left-0 w-3 h-3 bg-cyber-cyan rounded-full pointer-events-none z-[9999] transition-transform duration-75 ease-out shadow-[0_0_12px_#00F5FF]"
        style={{
          transform: `translate3d(${position.x - 6}px, ${position.y - 6}px, 0) scale(${isHovered ? 1.5 : 1})`,
        }}
      />

      {/* Large Glowing Outer Ring */}
      <div
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9998] transition-all duration-300 ease-out border flex items-center justify-center backdrop-blur-[1px] ${
          isHovered
            ? 'w-16 h-16 border-cyber-pink bg-cyber-pink/10 shadow-[0_0_25px_rgba(255,0,170,0.6)]'
            : 'w-9 h-9 border-cyber-cyan/50 bg-cyber-cyan/5 shadow-[0_0_15px_rgba(0,245,255,0.3)]'
        }`}
        style={{
          transform: `translate3d(${position.x - (isHovered ? 32 : 18)}px, ${position.y - (isHovered ? 32 : 18)}px, 0)`,
        }}
      >
        {cursorText && (
          <span className="text-[9px] font-orbitron font-bold tracking-widest text-cyber-pink uppercase drop-shadow-[0_0_5px_#FF00AA]">
            {cursorText}
          </span>
        )}
      </div>
    </>
  );
}
