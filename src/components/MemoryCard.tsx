import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HeartIcon,
  SparklesIcon,
  XIcon,
  PlayIcon,
  PlusIcon,
  VideoIcon } from
'lucide-react';
interface MemoryCardProps {
  id: number;
  title: string;
  date: string;
  description: string;
  emoji: string;
  gradient: string;
  rotation: number;
  align: 'left' | 'right';
  isOpen: boolean;
  onClick: () => void;
  mediaType?: 'image' | 'video';
  videoUrl?: string;
  secondVideoUrl?: string;
  imageUrl?: string;
}
export function MemoryCard({
  id,
  title,
  date,
  description,
  emoji,
  gradient,
  rotation,
  align,
  isOpen,
  onClick,
  mediaType = 'image',
  videoUrl,
  secondVideoUrl,
  imageUrl
}: MemoryCardProps) {
  // Random float duration for organic feel
  const floatDuration = 3 + id % 3 * 0.5;
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);
  // Handle video playback based on open state
  useEffect(() => {
    if (mediaType === 'video') {
      if (isOpen) {
        // Small delay to allow animation to start
        setTimeout(() => {
          videoRef.current?.play().catch(() => {

            // Autoplay might be blocked, that's okay
          });videoRef2.current?.play().catch(() => {

            // Autoplay might be blocked, that's okay
          });}, 300);
      } else {
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
        if (videoRef2.current) {
          videoRef2.current.pause();
          videoRef2.current.currentTime = 0;
        }
      }
    }
  }, [isOpen, mediaType]);
  const hasSecondVideo = mediaType === 'video' && secondVideoUrl !== undefined;
  return (
    <div
      className={`relative flex items-center justify-center md:justify-between w-full mb-32 md:mb-48
        ${align === 'left' ? 'md:flex-row' : 'md:flex-row-reverse'}
      `}>

      {/* Connector Dot on Center Line (Desktop Only) */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:block z-0">
        <motion.div
          initial={{
            scale: 0
          }}
          whileInView={{
            scale: 1
          }}
          viewport={{
            once: true
          }}
          className={`w-4 h-4 rounded-full border-2 border-white shadow-sm bg-rose-300`}>

          <div className="absolute inset-0 rounded-full bg-rose-400 animate-ping opacity-20" />
        </motion.div>
        {/* Horizontal Connector Line */}
        <motion.div
          initial={{
            width: 0,
            opacity: 0
          }}
          whileInView={{
            width: '60px',
            opacity: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0.2,
            duration: 0.5
          }}
          className={`absolute top-1/2 h-[2px] bg-rose-200/50 -z-10
            ${align === 'left' ? 'right-4 origin-right' : 'left-4 origin-left'}
          `} />

      </div>

      {/* The Card Container */}
      <div
        className={`relative z-10 w-full md:w-[45%] flex ${align === 'left' ? 'justify-end' : 'justify-start'}`}>

        <motion.div
          layout
          onClick={onClick}
          initial={{
            opacity: 0,
            scale: 0.8,
            rotate: rotation
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
            rotate: isOpen ? 0 : rotation
          }}
          viewport={{
            once: true,
            margin: '-50px'
          }}
          whileHover={
          !isOpen ?
          {
            scale: 1.05,
            rotate: rotation - 2
          } :
          {}
          }
          animate={
          !isOpen ?
          {
            y: [0, -10, 0],
            rotate: rotation
          } :
          {
            y: 0,
            rotate: 0
          }
          }
          transition={{
            y: {
              duration: floatDuration,
              repeat: Infinity,
              ease: 'easeInOut'
            },
            layout: {
              type: 'spring',
              stiffness: 300,
              damping: 30
            }
          }}
          className={`
            cursor-pointer relative group
            ${isOpen ? 'w-full max-w-2xl' : 'w-auto'}
          `}>

          {/* Tape Effect */}
          {!isOpen &&
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/40 backdrop-blur-sm rotate-[-5deg] shadow-sm z-20 pointer-events-none border-l border-r border-white/20" />
          }

          <motion.div
            layout
            className={`
              relative overflow-hidden shadow-lg transition-all duration-500
              ${isOpen ? 'bg-white rounded-2xl p-6 md:p-8 ring-4 ring-white/50 ring-offset-2 ring-offset-rose-100' : `bg-gradient-to-br ${gradient} rounded-3xl p-1 ring-2 ring-white/80 shadow-rose-200/50`}
            `}>

            {/* Collapsed Content */}
            {!isOpen &&
            <div className="w-24 h-24 md:w-32 md:h-32 flex flex-col items-center justify-center text-center relative overflow-hidden rounded-3xl">
                {/* Actual thumbnail image */}
                {imageUrl ?
              <img
                src={imageUrl}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover" /> :


              <div
                className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />

              }
                {/* Overlay for readability */}
                <div className="absolute inset-0 bg-black/20" />
                <span className="relative z-10 text-3xl md:text-4xl mb-1 filter drop-shadow-md transform group-hover:scale-110 transition-transform duration-300">
                  {emoji}
                </span>
                <span className="relative z-10 font-dancing text-white font-bold text-sm md:text-base leading-none drop-shadow-md">
                  {date}
                </span>

                {/* Play Icon Overlay for Video Types */}
                {mediaType === 'video' &&
              <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="bg-white/80 rounded-full p-2 shadow-sm backdrop-blur-sm">
                      <PlayIcon
                    size={16}
                    className="text-rose-500 fill-rose-500 ml-0.5" />

                    </div>
                  </div>
              }
              </div>
            }

            {/* Expanded Content */}
            <AnimatePresence mode="wait">
              {isOpen &&
              <motion.div
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                exit={{
                  opacity: 0,
                  y: -10
                }}
                transition={{
                  delay: 0.1
                }}
                className="flex flex-col md:flex-row gap-6">

                  {/* Left: Visual (Image or Video) */}
                  <div
                  className={`
                    w-full ${hasSecondVideo ? 'md:w-1/2' : 'md:w-1/3'} 
                    ${hasSecondVideo ? 'h-auto min-h-[320px]' : 'h-48 md:h-auto min-h-[160px]'}
                    rounded-xl flex items-center justify-center shadow-inner overflow-hidden relative
                    ${mediaType === 'video' ? 'bg-transparent shadow-none' : `bg-gradient-to-br ${gradient}`}
                  `}>

                    {mediaType === 'video' ?
                  hasSecondVideo ?
                  <div className="flex flex-col gap-4 w-full h-full">
                          {/* Video 1 */}
                          <div className="relative flex-1 bg-black rounded-lg overflow-hidden shadow-sm min-h-[150px]">
                            {videoUrl &&
                      <video
                        ref={videoRef}
                        src={videoUrl}
                        className="w-full h-full object-cover"
                        controls
                        muted
                        playsInline
                        loop />

                      }
                          </div>
                          {/* Video 2 or Placeholder */}
                          <div className="relative flex-1 bg-black rounded-lg overflow-hidden shadow-sm min-h-[150px]">
                            {secondVideoUrl ?
                      <video
                        ref={videoRef2}
                        src={secondVideoUrl}
                        className="w-full h-full object-cover"
                        controls
                        muted
                        playsInline
                        loop /> :


                      <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 border-2 border-dashed border-gray-300 text-gray-400 rounded-lg">
                                <div className="bg-white p-3 rounded-full shadow-sm mb-2">
                                  <VideoIcon
                            size={24}
                            className="text-rose-300" />

                                </div>
                                <span className="text-sm font-medium text-gray-500">
                                  Video 2 Coming Soon
                                </span>
                                <span className="text-xs text-gray-400 mt-1">
                                  Upload to fill this slot
                                </span>
                              </div>
                      }
                          </div>
                        </div> :

                  // Single Video
                  <div className="w-full h-full bg-black rounded-xl overflow-hidden">
                          {videoUrl &&
                    <video
                      ref={videoRef}
                      src={videoUrl}
                      className="w-full h-full object-cover"
                      controls
                      muted
                      playsInline
                      loop />

                    }
                        </div> :

                  imageUrl ?
                  <img
                    src={imageUrl}
                    alt={title}
                    className="w-full h-full object-cover" /> :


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
                      bounce: 0.5
                    }}
                    className="text-6xl">

                        {emoji}
                      </motion.div>
                  }
                  </div>

                  {/* Right: Text */}
                  <div className="flex-1 flex flex-col justify-center relative">
                    {/* Decorative elements */}
                    <SparklesIcon className="absolute -top-2 -right-2 text-yellow-400 w-6 h-6 animate-pulse" />

                    <span className="inline-block px-3 py-1 bg-rose-50 text-rose-500 text-xs font-bold uppercase tracking-widest rounded-full w-fit mb-3">
                      {date}
                    </span>

                    <h3 className="font-dancing text-3xl md:text-4xl font-bold text-gray-800 mb-4 leading-tight">
                      {title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed font-medium">
                      {description}
                    </p>

                    <div className="mt-6 flex justify-end">
                      <HeartIcon className="w-5 h-5 text-rose-400 fill-rose-100" />
                    </div>
                  </div>

                  {/* Close Hint */}
                  <button className="absolute top-4 right-4 text-gray-300 hover:text-gray-500 transition-colors z-20">
                    <XIcon size={20} />
                  </button>
                </motion.div>
              }
            </AnimatePresence>
          </motion.div>

          {/* Hover Glow Effect */}
          {!isOpen &&
          <div
            className={`
              absolute inset-0 rounded-3xl bg-white opacity-0 group-hover:opacity-20 
              transition-opacity duration-300 blur-xl -z-10 scale-110
            `} />

          }
        </motion.div>
      </div>
    </div>);

}