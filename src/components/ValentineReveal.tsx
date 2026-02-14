import React from 'react';
import { motion } from 'framer-motion';
import { TimelineHero } from './TimelineHero';
import { MemoryTimeline } from './MemoryTimeline';
import { ArrowRightIcon } from 'lucide-react';
interface ValentineRevealProps {
  onNextChapter: () => void;
}
export function ValentineReveal({ onNextChapter }: ValentineRevealProps) {
  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      className="relative z-10 w-full">

      <TimelineHero />
      <MemoryTimeline />
      <div className="py-20 text-center px-4">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          className="max-w-2xl mx-auto bg-white/60 backdrop-blur-sm rounded-3xl p-10 border border-white shadow-lg">

          <h2 className="text-3xl md:text-5xl font-bold text-rose-600 mb-6 font-dancing">
            And the story continues...
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            There's one more thing I want to show you.
          </p>

          <motion.button
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            onClick={onNextChapter}
            className="group px-8 py-4 bg-rose-500 text-white rounded-full font-bold text-lg shadow-xl shadow-rose-200 hover:bg-rose-600 transition-all flex items-center justify-center mx-auto">

            <span>Our Next Chapter</span>
            <ArrowRightIcon className="ml-2 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
      <div className="h-20" /> {/* Spacer */}
    </motion.div>);

}