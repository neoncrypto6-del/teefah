import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartIcon, SparklesIcon, MailIcon } from 'lucide-react';
type IntroStage = 'countdown' | 'hearts' | 'birthday' | 'cta';
interface IntroScreenProps {
  onComplete: () => void;
}
// Reusable floating hearts background component
const FloatingHeartsBackground = () =>
<div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
    {[...Array(20)].map((_, i) =>
  <motion.div
    key={i}
    className="absolute"
    initial={{
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 100,
      opacity: 0,
      scale: 0.5 + Math.random() * 0.5
    }}
    animate={{
      y: -100,
      opacity: [0, 0.8, 0],
      rotate: [-10, 10, -10]
    }}
    transition={{
      duration: 10 + Math.random() * 10,
      repeat: Infinity,
      delay: Math.random() * 5,
      ease: 'linear'
    }}>
    
        <span
      className="text-blue-400/60"
      style={{
        fontSize: `${16 + Math.random() * 24}px`
      }}>
      
          💙
        </span>
      </motion.div>
  )}
  </div>;

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const [stage, setStage] = useState<IntroStage>('countdown');
  const [countdownNumber, setCountdownNumber] = useState(3);
  useEffect(() => {
    if (stage === 'countdown') {
      if (countdownNumber > 0) {
        const timer = setTimeout(() => {
          setCountdownNumber(countdownNumber - 1);
        }, 1000);
        return () => clearTimeout(timer);
      } else {
        setTimeout(() => setStage('hearts'), 500);
      }
    } else if (stage === 'hearts') {
      const timer = setTimeout(() => setStage('birthday'), 2500);
      return () => clearTimeout(timer);
    } else if (stage === 'birthday') {
      const timer = setTimeout(() => setStage('cta'), 2000);
      return () => clearTimeout(timer);
    }
  }, [stage, countdownNumber]);
  return (
    <div className="fixed inset-0 w-full h-full bg-[#0a1628] flex items-center justify-center overflow-hidden z-50 font-serif">
      {/* Ambient background for all stages except hearts rain */}
      {stage !== 'hearts' && <FloatingHeartsBackground />}

      <AnimatePresence mode="wait">
        {stage === 'countdown' && countdownNumber > 0 &&
        <motion.div
          key={countdownNumber}
          initial={{
            scale: 0.5,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1
          }}
          exit={{
            scale: 1.5,
            opacity: 0
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut'
          }}
          className="relative flex items-center justify-center">
          
            {/* Pulsing rings */}
            <motion.div
            initial={{
              scale: 0.8,
              opacity: 0.8
            }}
            animate={{
              scale: 1.5,
              opacity: 0
            }}
            transition={{
              duration: 1,
              repeat: Infinity
            }}
            className="absolute w-64 h-64 rounded-full border-2 border-blue-400/30" />
          
            <motion.div
            initial={{
              scale: 0.8,
              opacity: 0.5
            }}
            animate={{
              scale: 2,
              opacity: 0
            }}
            transition={{
              duration: 1,
              delay: 0.2,
              repeat: Infinity
            }}
            className="absolute w-64 h-64 rounded-full border border-blue-300/20" />
          

            {/* Glow behind number */}
            <div className="absolute w-48 h-48 bg-blue-500/20 rounded-full blur-3xl"></div>

            <span className="relative text-transparent bg-clip-text bg-gradient-to-b from-white via-blue-100 to-blue-300 font-bold text-[15rem] sm:text-[20rem] drop-shadow-[0_0_30px_rgba(96,165,250,0.5)]">
              {countdownNumber}
            </span>
          </motion.div>
        }

        {stage === 'hearts' &&
        <div className="absolute inset-0">
            {[...Array(50)].map((_, i) =>
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: Math.random() * window.innerWidth,
              y: -100,
              opacity: 0
            }}
            animate={{
              y: window.innerHeight + 100,
              opacity: [0, 1, 1, 0]
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              delay: Math.random() * 0.8,
              ease: 'linear'
            }}>
            
                {i % 3 === 0 ?
            <HeartIcon
              className="text-blue-400"
              size={20 + Math.random() * 40}
              fill="currentColor" /> :


            <span
              className="text-blue-400 drop-shadow-lg"
              style={{
                fontSize: `${20 + Math.random() * 40}px`
              }}>
              
                    💙
                  </span>
            }
              </motion.div>
          )}
          </div>
        }

        {stage === 'birthday' &&
        <motion.div
          key="birthday-text"
          initial={{
            scale: 0.8,
            opacity: 0,
            y: 20
          }}
          animate={{
            scale: 1,
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            ease: 'easeOut'
          }}
          className="text-center px-4 relative z-10">
          
            <motion.div
            animate={{
              rotate: 360
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="absolute -top-20 -left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
          
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold text-white mb-4 tracking-wide">
              Happy Birthday
            </h1>
            <h2 className="text-6xl sm:text-8xl lg:text-9xl font-bold bg-gradient-to-r from-blue-400 via-blue-200 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(96,165,250,0.3)]">
              Teefah 💙
            </h2>
          </motion.div>
        }

        {stage === 'cta' &&
        <motion.div
          key="cta"
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut'
          }}
          className="text-center px-4 relative z-10 max-w-3xl mx-auto">
          
            {/* Top decorative divider */}
            <div className="flex items-center justify-center gap-4 mb-8 opacity-70">
              <div className="h-px w-24 bg-gradient-to-r from-transparent to-blue-400"></div>
              <SparklesIcon className="w-5 h-5 text-blue-300" />
              <div className="h-px w-24 bg-gradient-to-l from-transparent to-blue-400"></div>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-2 tracking-wide">
              Happy Birthday
            </h1>
            <h2 className="text-5xl sm:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-blue-400 via-blue-200 to-blue-500 bg-clip-text text-transparent mb-12 drop-shadow-[0_0_20px_rgba(96,165,250,0.3)]">
              Teefah 💙
            </h2>

            {/* Bottom decorative divider */}
            <div className="flex items-center justify-center gap-4 mb-12 opacity-70">
              <div className="h-px w-24 bg-gradient-to-r from-transparent to-blue-400"></div>
              <SparklesIcon className="w-5 h-5 text-blue-300" />
              <div className="h-px w-24 bg-gradient-to-l from-transparent to-blue-400"></div>
            </div>

            <div className="relative inline-block">
              {/* Decorative sparkles around button */}
              <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity
              }}
              className="absolute -top-6 -left-6 text-blue-300">
              
                <SparklesIcon className="w-6 h-6" />
              </motion.div>
              <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 2,
                delay: 1,
                repeat: Infinity
              }}
              className="absolute -bottom-6 -right-6 text-blue-300">
              
                <SparklesIcon className="w-6 h-6" />
              </motion.div>

              <motion.button
              onClick={onComplete}
              className="group relative flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#1e3a6e] to-[#1a2744] text-white text-xl sm:text-2xl font-semibold rounded-full shadow-2xl ring-1 ring-blue-400/50 hover:ring-blue-400 transition-all overflow-hidden"
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}
              animate={{
                boxShadow: [
                '0 0 20px rgba(96, 165, 250, 0.3)',
                '0 0 40px rgba(96, 165, 250, 0.6)',
                '0 0 20px rgba(96, 165, 250, 0.3)']

              }}
              transition={{
                boxShadow: {
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }
              }}>
              
                {/* Button shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"></div>

                <MailIcon className="w-6 h-6 text-blue-300 group-hover:scale-110 transition-transform" />
                <span>View Message from OfficialTeo</span>
              </motion.button>
            </div>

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
            className="mt-8 text-blue-200/60 italic text-lg tracking-wider">
            
              A special message awaits you...
            </motion.p>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}