import React, { useState, useRef, memo } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { MemoryCard } from './MemoryCard';
const MEMORIES = [
{
  id: 1,
  title: 'Can`t sleep',
  date: 'She wouldnt let me sleep--',
  description:
  'In this picture she said she would be more handsome than me if she were a boy, haha. would she?',
  emoji: '🌅',
  gradient: 'from-amber-200 to-rose-200',
  rotation: -3,
  xOffset: -20,
  yOffset: 0,
  mediaType: 'image' as const,
  // ✏️ REPLACE with your own image URL
  imageUrl:
  '/img1.jpg'
},
{
  id: 2,
  title: 'Feels like first meetup',
  date: 'bati na ulit :p',
  description:
  'This is my current favorite picture of us. Because we almost broke up but things were fix and I really believe that everything has a solution just need to find the right ways to fix things.',
  emoji: '☕',
  gradient: 'from-rose-200 to-pink-200',
  rotation: 2,
  xOffset: 30,
  yOffset: 40,
  mediaType: 'image' as const,
  // ✏️ REPLACE with your own image URL
  imageUrl:
  '/img2.png'
},
{
  id: 3,
  title: 'Monthsary Celebration',
  date: 'Ice cream^^',
  description:
  'This picture was taken during our monthsary. I can`t remember exactly when it was. It was almost 1 a.m, and we went to 7-Eleven to buy ice cream to celebrate, even though we didn`t have much money.',
  emoji: '🌙',
  gradient: 'from-indigo-200 to-purple-200',
  rotation: -2,
  xOffset: -40,
  yOffset: -20,
  mediaType: 'image' as const,
  // ✏️ REPLACE with your own image URL
  imageUrl:
  '/img3.jpg'
},
{
  id: 4,
  title: 'mentally stable ^^',
  date: 'Tiktoker',
  description:
  "This was the time I was having a breakdown because I was so stressed about school, money, and family problems. But when she visited, I forgot everything and had the best time of my life and that always happens when shes around.",
  emoji: '🎬',
  gradient: 'from-sky-200 to-cyan-200',
  rotation: 3,
  xOffset: 20,
  yOffset: 30,
  mediaType: 'video' as const,
  // ✏️ REPLACE with your own video URL
  videoUrl: "/0db3ba31-3a56-4cdd-977e-d6e8c08f43a2.mp4",
  
  // ✏️ REPLACE with your own thumbnail image URL
  imageUrl:
  '/img5.png'
},
{
  id: 5,
  title: 'bahay saamo isa ka anak',
  date: 'Favorite tiktok dance',
  description:
  "This is my favorite TikTok dance with her,Sadly. I can`t find our first video of this dance, so this is the video I used. Always thankful that you came into my life.",
  emoji: '🎥',
  gradient: 'from-slate-200 to-gray-300',
  rotation: -1.5,
  xOffset: -10,
  yOffset: -10,
  mediaType: 'video' as const,
  // ✏️ REPLACE with your own video URL
  videoUrl: "/64c78093-4f99-4cd0-9353-8040510def48.mp4",
  // ✏️ REPLACE with your own thumbnail image URL
  imageUrl:
  '/img6.png'
},
{
  id: 6,
  title: 'Beki',
  date: 'Make up artist',
  description:
  "In this picture, she was putting makeup on me, Even though I don`t like it, I couldn`t do anything because she`s the boss. The cool guy suddenly became girly, haha.",
  emoji: '💝',
  gradient: 'from-rose-300 to-red-200',
  rotation: 1.5,
  xOffset: 25,
  yOffset: 20,
  mediaType: 'image' as const,
  // ✏️ REPLACE with your own image URL
  imageUrl:
  '/img4.jpg'
}];

export function MemoryTimeline() {
  const [openId, setOpenId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end']
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  return (
    <div
      ref={containerRef}
      className="relative max-w-6xl mx-auto px-4 py-20 md:py-32">

      {/* Central Line Container */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 transform -translate-x-1/2 hidden md:block">
        {/* Base Line with Glow */}
        <div className="absolute inset-0 bg-rose-200/60 shadow-[0_0_15px_rgba(251,113,133,0.4)] rounded-full" />

        {/* Animated Progress Line */}
        <motion.div
          className="absolute top-0 left-0 right-0 bg-gradient-to-b from-rose-300 via-rose-500 to-rose-300 origin-top rounded-full"
          style={{
            scaleY,
            height: '100%'
          }} />

      </div>

      <div className="relative z-10">
        {MEMORIES.map((memory, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div
              key={memory.id}
              style={{
                // Apply organic offsets on desktop
                transform: `translate(${memory.xOffset}px, ${memory.yOffset}px)`
              }}
              className="transition-transform duration-500 ease-out">

              <MemoryCard
                {...memory}
                align={isLeft ? 'left' : 'right'}
                isOpen={openId === memory.id}
                onClick={() =>
                setOpenId(openId === memory.id ? null : memory.id)
                } />

            </div>);

        })}
      </div>
    </div>);

}