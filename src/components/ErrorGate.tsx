import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangleIcon, HeartIcon, XIcon, CheckIcon } from 'lucide-react';
// ✏️ REPLACE THIS URL with your own MP3 file
// You can upload your audio file and paste the link here
const CELEBRATION_AUDIO_URL =
'/Grow_Old_With_You_-_Adam_Sandler_256KBPS.mp3';
interface ErrorGateProps {
  onComplete: () => void;
}
type Stage = 1 | 2 | 3;
export function ErrorGate({ onComplete }: ErrorGateProps) {
  const [stage, setStage] = useState<Stage>(1);
  const [noBtnPosition, setNoBtnPosition] = useState({
    x: 0,
    y: 0
  });
  const [isHoveringNo, setIsHoveringNo] = useState(false);
  const noBtnRef = useRef<HTMLButtonElement>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  // Ref to hold the programmatic audio object
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Intentionally do NOT pause the programmatic audio on unmount
  // so playback can continue while the app navigates to the timeline.
  const handleYes = () => {
    if (stage === 1) setStage(2);else
    if (stage === 2) setStage(3);else
    if (stage === 3) {
      // Start playback and immediately navigate so the music continues
      // while the user scrolls the timeline. Persist the Audio object
      // on `window` so it isn't garbage-collected when this component unmounts.
      try {
        const existing = (window as any).__lovellaAudio as HTMLAudioElement | undefined;
        if (existing) {
          try {
            existing.currentTime = 0;
            existing.volume = 0.8;
            existing.play().catch((e: any) => console.log('Audio play failed:', e));
          } catch (e) {
            console.log('Existing audio error:', e);
          }
        } else {
          const audio = new Audio(CELEBRATION_AUDIO_URL);
          audio.preload = 'auto';
          audio.volume = 0.8;
          (window as any).__lovellaAudio = audio;
          // keep a local ref too (not used for cleanup)
          audioRef.current = audio;
          audio.play().catch((e) => console.log('Audio play failed:', e));
        }
      } catch (e) {
        console.log('Audio start error:', e);
      }

      // Immediately navigate to timeline — audio will continue playing.
      onComplete();
    }
    // Reset No button position when advancing
    setNoBtnPosition({
      x: 0,
      y: 0
    });
    setIsHoveringNo(false);
  };
  const handleNoHover = () => {
    // Calculate random position within a reasonable range
    // We want it to "dodge" the cursor
    const range = 150; // pixels
    const x = (Math.random() - 0.5) * range * 2;
    const y = (Math.random() - 0.5) * range * 2;
    setNoBtnPosition({
      x,
      y
    });
    setIsHoveringNo(true);
  };
  const handleNoClick = () => {
    // Fallback if they manage to click it (e.g. mobile tap)
    handleNoHover();
    // Could add a toast here if we had a toast component
  };
  const getMessage = () => {
    switch (stage) {
      case 1:
        return '⚠️ System Error Detected… Do you love the one who made this? 💌';
      case 2:
        return 'Are you sure? 🥺';
      case 3:
        return 'Pretty sure? 💞';
    }
  };
  return (
    <div className="relative z-20 min-h-screen flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          initial={{
            opacity: 0,
            scale: 0.9,
            y: 20
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
            y: -20
          }}
          transition={{
            duration: 0.3
          }}
          className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-rose-100 overflow-hidden">

          {/* Header resembling an error dialog but cute */}
          <div className="bg-rose-50 px-6 py-4 border-b border-rose-100 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-rose-600">
              <AlertTriangleIcon size={20} className="animate-pulse" />
              <span className="font-semibold font-mono text-sm">
                SYSTEM_LOVE_ERROR_404
              </span>
            </div>
            <div className="flex space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-300" />
              <div className="w-3 h-3 rounded-full bg-rose-300" />
              <div className="w-3 h-3 rounded-full bg-rose-300" />
            </div>
          </div>

          <div className="p-8 text-center">
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center text-rose-500">
                {stage === 1 && <AlertTriangleIcon size={32} />}
                {stage === 2 &&
                <HeartIcon size={32} className="animate-bounce" />
                }
                {stage === 3 &&
                <HeartIcon
                  size={32}
                  fill="currentColor"
                  className="animate-pulse" />

                }
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2 font-dancing">
              {stage === 1 ?
              'Critical Alert!' :
              stage === 2 ?
              'Wait a second...' :
              'Final Check'}
            </h2>

            <p className="text-lg text-gray-600 mb-8 font-medium">
              {getMessage()}
            </p>

            <div className="flex items-center justify-center space-x-4 h-14 relative">
              <motion.button
                whileHover={{
                  scale: 1.05
                }}
                whileTap={{
                  scale: 0.95
                }}
                onClick={handleYes}
                disabled={isPlayingAudio}
                className={`px-8 py-2.5 rounded-full font-semibold shadow-lg transition-colors flex items-center space-x-2 z-10
                  ${isPlayingAudio ? 'bg-rose-300 text-white opacity-70 pointer-events-none' : 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-200'}`}> 

                <CheckIcon size={18} />
                <span>Yes!</span>
              </motion.button>

              <div className="relative w-24 h-10 flex items-center justify-center">
                <motion.button
                  ref={noBtnRef}
                  animate={{
                    x: noBtnPosition.x,
                    y: noBtnPosition.y
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 20
                  }}
                  onMouseEnter={handleNoHover}
                  onClick={handleNoClick}
                  className="absolute px-8 py-2.5 bg-white border-2 border-rose-200 text-rose-400 rounded-full font-semibold hover:bg-rose-50 transition-colors flex items-center space-x-2 whitespace-nowrap">

                  <XIcon size={18} />
                  <span>No</span>
                </motion.button>
              </div>
            </div>

            {isHoveringNo &&
            <motion.p
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              className="text-xs text-rose-400 mt-6 italic">

                Hmm... try again 😏💘
              </motion.p>
            }
          </div>
        </motion.div>
      </AnimatePresence>
    </div>);

}