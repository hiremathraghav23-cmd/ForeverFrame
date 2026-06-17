import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaTimes, FaExpand } from 'react-icons/fa';

import watchGift from '../assets/watch_gift.png';
import collegeSelfie1 from '../assets/college_selfie_1.png';
import collegeSelfie2 from '../assets/college_selfie_2.png';
import realRcbTogether from '../assets/real_rcb_together.jpg';
import realRcbBackToBack from '../assets/real_rcb_back_to_back.jpg';
import adiyogiSelfie from '../assets/adiyogi_selfie.png';
import adiyogiHands from '../assets/adiyogi_hands.png';

export default function Gallery() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const galleryItems = [
    {
      src: collegeSelfie1,
      title: 'Sir MVIT Days',
      subtitle: 'Where it all began',
      desc: 'One of our first college photos together at Sir MVIT. At first we were complete strangers, but this was the start of something beautiful.',
      tilt: '-rotate-2'
    },
    {
      src: collegeSelfie2,
      title: 'Strangers to Friends',
      subtitle: 'Sharing daily stories',
      desc: 'Slowly our conversations grew deeper. This memory marks the transition from classmates to close friends.',
      tilt: 'rotate-3'
    },
    {
      src: realRcbTogether,
      title: 'Our Match Day',
      subtitle: 'Cheering for RCB',
      desc: 'Wearing our matching RCB jerseys! We cheered side by side, supporting our favorite team together.',
      tilt: '-rotate-1'
    },
    {
      src: realRcbBackToBack,
      title: 'Perfect Partners',
      subtitle: 'Back to back, side by side',
      desc: 'Cheeky back-to-back pose in our Qatar Airways jerseys. Partners in crime and matching styles.',
      tilt: 'rotate-2'
    },
    {
      src: adiyogiSelfie,
      title: 'Adiyogi Selfie',
      subtitle: 'Our first long ride',
      desc: 'Our first long bike ride adventure to Adiyogi Temple, one week after proposal! A ride full of laughter, wind, and happiness.',
      tilt: '-rotate-3'
    },
    {
      src: adiyogiHands,
      title: 'Holding Hands',
      subtitle: 'Together in front of Adiyogi',
      desc: 'Holding your hand tight in front of the majestic Adiyogi statue. Our first adventure together.',
      tilt: 'rotate-1'
    },
    {
      src: watchGift,
      title: 'Birthday Gift',
      subtitle: 'A cherishable surprise',
      desc: 'The beautiful watch she gifted me for my birthday. A symbol of her care and love that keeps ticking next to my heart.',
      tilt: '-rotate-2'
    }
  ];

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-24 px-6 md:px-16 bg-[#180a29] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-title text-white">📸 Special Memories Gallery</h2>
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-romantic-deepPink to-transparent mx-auto mt-4" />
            <p className="text-white/60 font-handwritten text-2xl mt-3 text-glow-rose">Our beautiful moments captured in polaroids...</p>
          </motion.div>
        </div>

        {/* Polaroid Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12 justify-items-center">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`p-4 pb-6 bg-[#fcfaf7] border border-stone-200/50 shadow-2xl rounded-sm cursor-pointer hover:shadow-romantic-rose/20 hover:scale-[1.03] transition-all duration-300 relative flex flex-col justify-between max-w-[280px] w-full ${item.tilt}`}
              onClick={() => setActiveImageIndex(idx)}
            >
              {/* Photo Area inside Polaroid */}
              <div className="relative overflow-hidden aspect-[4/5] bg-stone-900 border border-stone-300/40 rounded-sm flex items-center justify-center">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
                {/* Overlay Expand Icon on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <span className="p-2.5 bg-romantic-deepPink/80 rounded-full text-white shadow-lg transform scale-75 hover:scale-100 transition-transform duration-300">
                    <FaExpand size={16} />
                  </span>
                </div>
              </div>

              {/* Polaroid bottom caption */}
              <div className="pt-5 text-center flex flex-col items-center">
                <span className="font-handwritten text-2xl text-stone-800 font-bold select-none leading-none">
                  {item.title}
                </span>
                <span className="text-[10px] font-sans font-medium text-stone-500/80 uppercase tracking-widest mt-1 select-none leading-none">
                  {item.subtitle}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#130722]/95 backdrop-blur-md flex items-center justify-center p-4 select-none"
            onClick={() => setActiveImageIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImageIndex(null)}
              className="absolute top-6 right-6 p-3 bg-white/5 hover:bg-white/15 rounded-full text-white transition-colors border border-white/10 z-50 cursor-pointer"
            >
              <FaTimes size={20} />
            </button>

            {/* Navigation Controls */}
            <button
              onClick={handlePrev}
              className="absolute left-4 p-3 bg-white/5 hover:bg-white/15 rounded-full text-white transition-colors border border-white/10 z-50 cursor-pointer"
            >
              <FaChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 p-3 bg-white/5 hover:bg-white/15 rounded-full text-white transition-colors border border-white/10 z-50 cursor-pointer"
            >
              <FaChevronRight size={20} />
            </button>

            {/* Expanded Content Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full flex flex-col md:flex-row items-center gap-8 bg-[#1f0b37]/90 p-6 md:p-8 rounded-3xl border border-white/15 shadow-2xl overflow-hidden glass-panel"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Image View */}
              <div className="w-full md:w-3/5 flex items-center justify-center min-h-[300px] md:min-h-[450px] relative">
                <div className="absolute inset-0 bg-romantic-rose/15 rounded-full blur-[80px] -z-10" />
                <img
                  src={galleryItems[activeImageIndex].src}
                  alt={galleryItems[activeImageIndex].title}
                  className="max-h-[350px] md:max-h-[480px] rounded-xl object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
                />
              </div>

              {/* Right Story Description */}
              <div className="w-full md:w-2/5 flex flex-col justify-center space-y-4 text-left">
                <span className="text-sm font-semibold uppercase tracking-widest text-romantic-deepPink">
                  {galleryItems[activeImageIndex].subtitle}
                </span>
                <h2 className="text-3xl font-bold font-title text-white">
                  {galleryItems[activeImageIndex].title}
                </h2>
                <div className="h-[1px] w-20 bg-romantic-rose/30" />
                <p className="text-white/85 font-sans font-light leading-relaxed text-sm md:text-base">
                  {galleryItems[activeImageIndex].desc}
                </p>
                <div className="pt-4 text-romantic-pink font-handwritten text-3xl text-glow-rose">
                  Forever and always...
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
