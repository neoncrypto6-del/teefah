import React from 'react';
import { motion } from 'framer-motion';
import { HeartIcon, ChevronDownIcon } from 'lucide-react';
export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-radial from-blue-900/30 via-[#0a1628] to-[#0a1628]">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) =>
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 100,
            opacity: 0
          }}
          animate={{
            y: -100,
            opacity: [0, 0.6, 0]
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'linear'
          }}>
          
            <HeartIcon
            className="text-blue-400/30"
            size={20 + Math.random() * 30}
            fill="currentColor" />
          
          </motion.div>
        )}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Lead image */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 1,
              ease: 'easeOut'
            }}
            className="flex-shrink-0">
            
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
              <img
                src="/IMG_8867.jpg"
                alt="Teefah"
                className="relative w-72 h-96 sm:w-80 sm:h-[28rem] lg:w-96 lg:h-[32rem] object-cover rounded-2xl shadow-2xl ring-4 ring-blue-400/30" />
              
            </div>
          </motion.div>

          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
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
                duration: 0.8,
                delay: 0.3
              }}>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4">
                Happy Birthday
              </h1>
            </motion.div>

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
                duration: 0.8,
                delay: 0.5
              }}
              className="flex items-center justify-center lg:justify-start gap-3 mb-6">
              
              <h2 className="text-6xl sm:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent">
                Teefah
              </h2>
              <motion.span
                animate={{
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="text-5xl sm:text-6xl">
                
                💙
              </motion.span>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                duration: 0.8,
                delay: 0.7
              }}
              className="flex items-center justify-center lg:justify-start gap-4 mb-8">
              
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-400"></div>
              <p className="text-xl sm:text-2xl text-blue-200 font-light tracking-wider">
                March 31st
              </p>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-400"></div>
            </motion.div>

            <motion.p
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                duration: 0.8,
                delay: 0.9
              }}
              className="text-lg sm:text-xl text-blue-100/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              
              Today we celebrate the most beautiful soul, the brightest light,
              and the love of my life.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          duration: 1,
          delay: 1.5
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2">
        
        <motion.div
          animate={{
            y: [0, 10, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}>
          
          <ChevronDownIcon className="w-8 h-8 text-blue-300/60" />
        </motion.div>
      </motion.div>
    </section>);

}