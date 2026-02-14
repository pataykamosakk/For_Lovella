import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
// A collection of heart emojis to float in the background
const HEARTS = ['❤️', '💖', '💕', '💗', '💓', '💘', '💝'];
interface Heart {
  id: number;
  x: number;
  emoji: string;
  duration: number;
  delay: number;
  scale: number;
}
export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);
  useEffect(() => {
    // Generate a fixed set of hearts on mount to avoid hydration mismatches
    // and keep performance steady
    const newHearts: Heart[] = Array.from({
      length: 20
    }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
      duration: 10 + Math.random() * 20,
      delay: Math.random() * -20,
      scale: 0.5 + Math.random() * 1 // Random size
    }));
    setHearts(newHearts);
  }, []);
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) =>
      <motion.div
        key={heart.id}
        className="absolute bottom-[-50px] text-4xl opacity-30 select-none"
        initial={{
          y: 0,
          x: `${heart.x}vw`,
          opacity: 0
        }}
        animate={{
          y: '-120vh',
          opacity: [0, 0.4, 0],
          rotate: [0, 45, -45, 0]
        }}
        transition={{
          duration: heart.duration,
          repeat: Infinity,
          delay: heart.delay,
          ease: 'linear'
        }}
        style={{
          scale: heart.scale,
          left: 0 // Position is handled by x in initial/animate
        }}>

          {heart.emoji}
        </motion.div>
      )}

      {/* Gradient overlay to soften the background */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-100/40 via-transparent to-rose-200/40" />
    </div>);

}