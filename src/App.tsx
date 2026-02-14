import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingHearts } from './components/FloatingHearts';
import { ErrorGate } from './components/ErrorGate';
import { ValentineReveal } from './components/ValentineReveal';
import { NextChapterPage } from './components/NextChapterPage';
type PageState = 'gate' | 'timeline' | 'nextchapter';
export function App() {
  const [pageState, setPageState] = useState<PageState>('gate');
  // Handle overflow based on state
  useEffect(() => {
    if (pageState === 'timeline') {
      document.body.style.overflow = 'auto';
      document.body.style.overflowX = 'hidden';
    } else {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.overflowX = '';
    };
  }, [pageState]);
  const handleGateComplete = () => {
    setPageState('timeline');
    // Scroll to top when unlocking
    window.scrollTo(0, 0);
  };
  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 font-sans selection:bg-rose-200 selection:text-rose-900">
      {/* Background Elements - Fixed position */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <FloatingHearts />
      </div>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {pageState === 'gate' &&
        <motion.div
          key="gate"
          exit={{
            opacity: 0,
            scale: 0.95,
            filter: 'blur(10px)'
          }}
          transition={{
            duration: 0.8,
            ease: 'easeInOut'
          }}
          className="fixed inset-0 z-50 flex items-center justify-center">

            <ErrorGate onComplete={handleGateComplete} />
          </motion.div>
        }

        {pageState === 'timeline' &&
        <motion.div
          key="timeline"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0,
            x: -100
          }}
          transition={{
            duration: 0.5
          }}
          className="relative z-10 w-full">

            <ValentineReveal
            onNextChapter={() => {
              window.scrollTo({
                top: 0,
                behavior: 'smooth'
              });
              setPageState('nextchapter');
            }} />

          </motion.div>
        }

        {pageState === 'nextchapter' &&
        <motion.div
          key="nextchapter"
          initial={{
            opacity: 0,
            x: 100
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          exit={{
            opacity: 0,
            x: 100
          }}
          transition={{
            duration: 0.5
          }}
          className="relative z-20 w-full min-h-screen">

            <NextChapterPage onBack={() => setPageState('timeline')} />
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}