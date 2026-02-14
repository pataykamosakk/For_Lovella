import React, { Children, memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, HeartIcon } from 'lucide-react';
interface NextChapterPageProps {
  onBack: () => void;
}
export function NextChapterPage({ onBack }: NextChapterPageProps) {
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative z-30">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-3xl w-full bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-16 text-center border border-rose-100">

        <motion.div
          variants={item}
          className="flex justify-center space-x-4 mb-8 text-4xl">

          <motion.span
            animate={{
              y: [0, -10, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              delay: 0
            }}>

            🌸
          </motion.span>
          <motion.span
            animate={{
              y: [0, -10, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              delay: 0.2
            }}>

            🍫
          </motion.span>
          <motion.span
            animate={{
              y: [0, -10, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              delay: 0.4
            }}>

            💐
          </motion.span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-4xl md:text-6xl font-bold text-rose-600 mb-8 font-dancing">

          Dear LOML 💛    
        </motion.h1>

        <motion.div
          variants={item}
          className="space-y-6 text-gray-700 text-lg leading-relaxed mb-12">

          <p>
           Hi love, you know that I’m not good at putting my feelings into words, so I hope you’ll understand. I don’t even know if this Valentine’s gift is enough, but this is what I can do for now. I’ll make it up to you next time. I know things aren’t going as we planned, but that’s life. There will always be unexpected changes. But never forget that I will always be patient with you, even if you have an incomprehensible attitude, haha. And I will always be proud of you in every accomplishment you achieve. You know that I will always choose to love you, even on the hard days.

Remember that we are not always in a hard situation. In every struggle we face, I know God has better plans for us. So please be patient with me, because I know the day will come when we will achieve what we want, together. Through everything, it’s still you. 💛
          </p>
          <p className="font-medium text-rose-500">Happy valentines my Baba(kath/labla)</p>
          <div className="flex justify-center py-4">
            <HeartIcon
              size={48}
              className="text-rose-500 fill-current animate-pulse" />

          </div>
        </motion.div>

        <motion.button
          variants={item}
          whileHover={{
            scale: 1.05
          }}
          whileTap={{
            scale: 0.95
          }}
          onClick={onBack}
          className="inline-flex items-center px-6 py-3 bg-rose-100 text-rose-600 rounded-full font-semibold hover:bg-rose-200 transition-colors">

          <ArrowLeftIcon size={18} className="mr-2" />
          Back to Our Story
        </motion.button>
      </motion.div>
    </div>);

}