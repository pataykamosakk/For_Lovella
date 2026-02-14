import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { HeartIcon } from 'lucide-react';
export function TimelineHero() {
  return (
    <div className="relative min-h-[60vh] flex flex-col items-center justify-center text-center px-4 pt-20 pb-10">
      <motion.div
        initial={{
          scale: 0,
          rotate: -180
        }}
        animate={{
          scale: 1,
          rotate: 0
        }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 20,
          duration: 1.5
        }}
        className="mb-8 text-rose-500">

        <HeartIcon size={80} fill="currentColor" />
      </motion.div>

      <motion.h1
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.5,
          duration: 0.8
        }}
        className="text-5xl md:text-7xl font-bold text-rose-600 mb-6 drop-shadow-sm">

        Our Love Story
      </motion.h1>

      <motion.p
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 1,
          duration: 1
        }}
        className="text-xl md:text-2xl text-gray-600 max-w-2xl font-dancing leading-relaxed">

        "Every moment with you is a memory I want to keep forever."
      </motion.p>

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 1.5,
          duration: 0.8
        }}
        className="mt-12 animate-bounce text-rose-400">

        <span className="text-sm font-medium tracking-widest uppercase">
          Scroll Down
        </span>
        <div className="w-0.5 h-12 bg-gradient-to-b from-rose-400 to-transparent mx-auto mt-2" />
      </motion.div>
    </div>);

}