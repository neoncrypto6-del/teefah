import React from 'react';
import { motion } from 'framer-motion';
import { HeartIcon } from 'lucide-react';
export function Footer() {
  return (
    <footer className="relative w-full py-12 bg-gradient-to-b from-[#1a2744] to-[#0a1628]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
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
          transition={{
            duration: 0.8
          }}
          className="space-y-4">
          
          <div className="flex items-center justify-center gap-2">
            <span className="text-blue-200/80">Made with</span>
            <motion.div
              animate={{
                scale: [1, 1.3, 1]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}>
              
              <HeartIcon
                className="w-5 h-5 text-blue-400"
                fill="currentColor" />
              
            </motion.div>
            <span className="text-blue-200/80">for Teefah</span>
          </div>

          <p className="text-2xl sm:text-3xl font-bold text-transparent bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text">
            Happy Birthday, My Love
          </p>

          <div className="flex items-center justify-center gap-4 pt-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-400/50"></div>
            <p className="text-blue-300/60 text-sm">2026</p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-400/50"></div>
          </div>
        </motion.div>
      </div>
    </footer>);

}