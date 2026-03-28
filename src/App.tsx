import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IntroScreen } from './components/IntroScreen';
import { HeroSection } from './components/HeroSection';
import { PhotoGallery } from './components/PhotoGallery';
import { BirthdayMessage } from './components/BirthdayMessage';
import { Footer } from './components/Footer';
export function App() {
  const [showIntro, setShowIntro] = useState(true);
  return (
    <div className="w-full min-h-screen bg-[#0a1628]">
      <AnimatePresence mode="wait">
        {showIntro ?
        <IntroScreen key="intro" onComplete={() => setShowIntro(false)} /> :

        <motion.div
          key="main"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            duration: 0.8
          }}>
          
            <HeroSection />
            <PhotoGallery />
            <BirthdayMessage />
            <Footer />
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}