import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon } from 'lucide-react';
const photos = [
{
  url: "/IMG_6356.jpg",
  alt: 'Lateefat with glasses'
},
{
  url: "/IMG_6524.jpg",
  alt: 'Lateefat smiling'
},
{
  url: "/IMG_6406.jpg",
  alt: 'Lateefat in black outfit'
},
{
  url: "/IMG_6359.jpg",
  alt: 'Lateefat in grey top'
},
{
  url: "/IMG_3801.jpg",
  alt: 'Lateefat mirror selfie'
},
{
  url: "/IMG_6779.jpg",
  alt: 'Teefah in black shirt, blue headwrap'
},
{
  url: "/IMG_8882.jpg",
  alt: 'Teefah on vintage phone'
},
{
  url: "/IMG_8873.jpg",
  alt: 'Teefah by pink car'
},
{
  url: "/IMG_8870.jpg",
  alt: 'Teefah posing, dark background'
},
{
  url: "/IMG_8597.jpg",
  alt: 'Teefah with teddy bear'
},
{
  url: "/IMG_8850.jpg",
  alt: 'Teefah seated, patterned skirt'
},
{
  url: "/IMG_8508.jpg",
  alt: 'Teefah blowing kiss'
},
{
  url: "/IMG_9349.jpg",
  alt: 'Teefah in green and yellow outfit'
},
{
  url: "/IMG_9304.jpg",
  alt: 'Teefah in blue lace outfit'
}];

export function PhotoGallery() {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <section className="relative w-full py-20 sm:py-32 bg-gradient-to-b from-[#0a1628] via-[#1a2744] to-[#0a1628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
          className="text-center mb-16">
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Beautiful Moments
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-blue-400"></div>
            <p className="text-xl text-blue-200/80">My Favorite Views of You</p>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-blue-400"></div>
          </div>
        </motion.div>

        {/* Mobile: Stacked collection */}
        <div className="sm:hidden">
          <motion.div
            className="relative mx-auto w-80 h-96 cursor-pointer"
            onClick={() => setIsExpanded(true)}
            whileTap={{
              scale: 0.95
            }}>
            
            {photos.slice(0, 5).map((photo, index) =>
            <motion.div
              key={index}
              className="absolute inset-0"
              initial={{
                rotate: 0,
                x: 0,
                y: 0
              }}
              animate={{
                rotate: (index - 2) * 3,
                x: (index - 2) * 8,
                y: index * 4,
                zIndex: 5 - index
              }}
              transition={{
                duration: 0.3
              }}>
              
                <div className="w-full h-full bg-white rounded-2xl shadow-2xl ring-2 ring-blue-400/30 overflow-hidden">
                  <img
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-full object-cover" />
                
                </div>
              </motion.div>
            )}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-blue-500/90 text-white px-6 py-3 rounded-full font-semibold text-lg shadow-lg">
                Tap to view all {photos.length} photos
              </div>
            </div>
          </motion.div>
        </div>

        {/* Desktop: Grid layout */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {photos.map((photo, index) =>
          <motion.div
            key={index}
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
              duration: 0.6,
              delay: index * 0.1
            }}
            whileHover={{
              scale: 1.05
            }}
            className="group relative">
            
              <div className="absolute inset-0 bg-blue-500/10 blur-xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative overflow-hidden rounded-2xl ring-2 ring-blue-400/20 group-hover:ring-blue-400/50 transition-all duration-300">
                <img
                src={photo.url}
                alt={photo.alt}
                className="w-full h-80 sm:h-96 object-cover transition-transform duration-500 group-hover:scale-110" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile expanded lightbox */}
      <AnimatePresence>
        {isExpanded &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="fixed inset-0 z-50 bg-[#0a1628] overflow-y-auto">
          
            <div className="min-h-screen p-4 pb-20">
              <button
              onClick={() => setIsExpanded(false)}
              className="fixed top-4 right-4 z-10 bg-blue-500 text-white p-3 rounded-full shadow-lg">
              
                <XIcon className="w-6 h-6" />
              </button>

              <div className="max-w-2xl mx-auto pt-16 space-y-6">
                {photos.map((photo, index) =>
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 20
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  delay: index * 0.1
                }}
                className="rounded-2xl overflow-hidden ring-2 ring-blue-400/30">
                
                    <img
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-auto object-cover" />
                
                  </motion.div>
              )}
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </section>);

}