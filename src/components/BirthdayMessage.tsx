import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { HeartIcon, SparklesIcon } from 'lucide-react';
export function BirthdayMessage() {
  return (
    <section className="relative w-full py-20 sm:py-32 bg-gradient-to-b from-[#0a1628] to-[#1a2744]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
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
          className="relative">
          
          {/* Decorative elements */}
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-400/10 rounded-full blur-2xl"></div>

          {/* Card */}
          <div className="relative bg-gradient-to-br from-[#1e3a6e]/40 to-[#1a2744]/60 backdrop-blur-sm rounded-3xl p-8 sm:p-12 lg:p-16 ring-1 ring-blue-400/20 shadow-2xl">
            {/* Header */}
            <div className="text-center mb-12">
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
                transition={{
                  duration: 0.5,
                  delay: 0.2
                }}
                className="inline-flex items-center gap-2 mb-4">
                
                <HeartIcon
                  className="w-6 h-6 text-blue-400"
                  fill="currentColor" />
                
                <SparklesIcon className="w-6 h-6 text-gold-bright" />
                <HeartIcon
                  className="w-6 h-6 text-blue-400"
                  fill="currentColor" />
                
              </motion.div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
                For You, Teefah 💙
              </h2>
              <p className="text-blue-200/60 text-lg">A Letter to My Queen</p>
            </div>

            {/* Message */}
            <div className="space-y-6 text-blue-50/90 text-base sm:text-lg leading-relaxed">
              <p>Hey Mama 💙,</p>

              <p>
                Today marks another beautiful chapter in the incredible story of
                your life, and I am so blessed to be here to celebrate it with
                you. As you turn another year older, I want you to know just how
                much you mean to me and how grateful I am for every moment we
                share together.
              </p>

              <p>
                Teefah💙, you are the light that brightens my darkest days, the
                smile that makes my heart skip a beat, and the love that gives
                my life meaning. Your kindness, your strength, your beauty—both
                inside and out—never cease to amaze me. You have a way of making
                everything around you more beautiful, more meaningful, more full
                of life.
              </p>

              <p>
                As you step into this new year of your life, I pray that it
                brings you everything your heart desires and more. May you
                continue to grow in wisdom, grace, and beauty. May every dream
                you've ever had come to fruition, and may new opportunities open
                doors you never even knew existed.
              </p>

              <p>
                I love the way you laugh, the way you care for others, the way
                you pursue your passions with such dedication and fire. You
                inspire me every single day to be better, to love harder, and to
                appreciate the precious gift of life. Being with you has taught
                me what true love really means.
              </p>

              <p>
                On this special day, I want you to feel celebrated, cherished,
                and loved beyond measure—because that's exactly what you
                deserve. You are my queen, my best friend, my everything.
              </p>

              {/* Prayer Section */}
              <div className="pt-8 mt-8 border-t border-blue-400/20">
                <h3 className="text-2xl sm:text-3xl font-bold text-blue-300 mb-6 flex items-center gap-2">
                  <SparklesIcon className="w-6 h-6" />
                  My Prayer for You
                </h3>

                <div className="space-y-4 text-blue-100/90">
                  <p>
                    I pray that Almighty Allah continues to bless you abundantly
                    in every area of your life. May He grant you perfect health,
                    unwavering strength, and boundless joy. May His divine
                    protection surround you always, keeping you safe from harm
                    and guiding your steps on the path to greatness💙.
                  </p>

                  <p>
                    I pray for success in all your endeavors—that every goal you
                    set, you achieve; every challenge you face, you overcome;
                    and every mountain before you, you conquer with grace and
                    confidence. May doors of opportunity swing wide open for
                    you, and may favor follow you wherever you go.
                  </p>

                  <p>
                    I pray for peace in your heart and mind, for clarity in your
                    decisions, and for wisdom beyond your years. May you always
                    know how deeply you are loved—by God, by me, and by everyone
                    whose life you've touched with your beautiful spirit.
                  </p>

                  <p>
                    May this year be filled with unforgettable memories,
                    incredible adventures, and moments that take your breath
                    away. May you laugh more, love deeper, and live fully. May
                    your light continue to shine brightly, illuminating the
                    world around you.
                  </p>

                  <p>
                    And above all, may you never forget how special, how
                    precious, and how irreplaceable you are. You are a gift to
                    this world, Lateefat, and I thank God every day that I get
                    to call you mine.
                  </p>
                </div>
              </div>

              <p className="pt-6 text-xl sm:text-2xl font-semibold text-blue-200 text-center">
                Happy Birthday, my love. Here's to you, to us, and to a future
                filled with endless possibilities. 💙
              </p>

              <p className="text-right text-blue-300/80 italic">
                Forever yours, With all my love "Officialteo💙
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}