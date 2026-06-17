import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaMapMarkerAlt, FaUsers, FaAngry, FaMotorcycle, FaGift, FaLocationArrow } from 'react-icons/fa';

import collegeSelfie1 from '../assets/college_selfie_1.png';
import collegeSelfie2 from '../assets/college_selfie_2.png';
import adiyogiSelfie from '../assets/adiyogi_selfie.png';
import adiyogiHands from '../assets/adiyogi_hands.png';
import watchGift from '../assets/watch_gift.png';

export default function OurStory() {
  const events = [
    {
      id: 1,
      title: 'First Meeting',
      date: '16 October 2024',
      location: 'Sir M Visvesvaraya Institute of Technology (Sir MVIT)',
      story: 'We met for the first time at Sir MVIT College. At first we were complete strangers.',
      icon: <FaMapMarkerAlt className="text-romantic-rose" />,
      image: collegeSelfie1,
      align: 'left',
    },
    {
      id: 2,
      title: 'From Strangers to Friends',
      date: 'Late 2024',
      location: 'Our Daily Conversations',
      story: 'Slowly we started talking, sharing conversations, and becoming friends.',
      icon: <FaUsers className="text-romantic-purple" />,
      image: collegeSelfie2,
      align: 'right',
    },
    {
      id: 3,
      title: 'The Jealous Phase',
      date: 'Early 2025',
      location: 'In My Heart',
      story: 'I used to feel jealous whenever she talked with other people because she had already become special to me.',
      icon: <FaAngry className="text-amber-400 animate-bounce" />,
      image: null,
      isJealous: true,
      align: 'left',
    },
    {
      id: 4,
      title: 'Proposal Day',
      date: 'April 2025',
      location: 'A Moment to Remember',
      story: 'After months of friendship, I finally told her how I felt. She accepted and made me the happiest person.',
      icon: <FaHeart className="text-romantic-rose animate-pulse" />,
      image: null,
      isProposal: true,
      align: 'right',
    },
    {
      id: 5,
      title: 'First Long Ride Together',
      date: 'April 2025 (One week later)',
      location: 'Adiyogi Temple',
      story: 'One week after she accepted my proposal, we went on our first long bike ride together to Adiyogi Temple.',
      icon: <FaMotorcycle className="text-sky-400" />,
      images: [adiyogiSelfie, adiyogiHands],
      caption: 'Our first adventure together ❤️',
      align: 'left',
    },
    {
      id: 6,
      title: 'Birthday Gift',
      date: 'My Birthday',
      location: 'From Impana with Love',
      story: 'She gifted me this watch for my birthday. Every time I look at it, it reminds me of her love and care.',
      icon: <FaGift className="text-amber-300 animate-pulse" style={{ animationDuration: '3s' }} />,
      image: watchGift,
      caption: "A gift I'll cherish forever ❤️",
      isGift: true,
      align: 'right',
    }
  ];

  return (
    <section id="story" className="py-24 px-6 md:px-16 bg-[#130722] relative overflow-hidden">
      {/* Background visual shapes */}
      <div className="absolute top-[30%] right-[-5%] w-[250px] h-[250px] bg-romantic-deepPink/5 rounded-full blur-[90px] -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-title text-white">❤️ Our Real Journey ❤️</h2>
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-romantic-deepPink to-transparent mx-auto mt-4" />
            <p className="text-white/60 font-handwritten text-2xl mt-3 text-glow-rose">Every step with you has been a blessing...</p>
          </motion.div>
        </div>

        {/* Timeline Path */}
        <div className="relative">
          {/* Vertical central line (hidden on mobile, centered on desktop) */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-romantic-rose/50 via-romantic-purple/40 to-romantic-rose/10 -translate-x-1/2" />

          {/* Timeline Events */}
          <div className="space-y-20">
            {events.map((event, index) => (
              <div
                key={event.id}
                className={`flex flex-col md:flex-row items-stretch relative ${
                  event.align === 'right' ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline node icon */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 w-9 h-9 rounded-full bg-[#1b0a2f] border-2 border-romantic-rose flex items-center justify-center z-10 shadow-[0_0_10px_rgba(255,20,147,0.3)] select-none">
                  {event.icon}
                </div>

                {/* Left/Right Card Spacer for desktop */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-10 flex flex-col justify-center">
                  <motion.div
                    initial={{ opacity: 0, x: event.align === 'left' ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className={`p-6 md:p-8 rounded-2xl glass-card relative overflow-hidden ${
                      event.isGift ? 'shadow-[0_0_20px_rgba(245,214,198,0.15)] hover:shadow-[0_0_30px_rgba(245,214,198,0.35)] border-rosegold/30' : ''
                    }`}
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                      <FaHeart size={90} className="text-romantic-rose" />
                    </div>

                    <span className="text-xs font-semibold text-rosegold-light bg-romantic-rose/25 px-3 py-1 rounded-full inline-block mb-3 select-none">
                      {event.date}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-1 font-sans">{event.title}</h3>
                    <h4 className="text-sm italic text-romantic-purple mb-4 flex items-center gap-1.5">
                      <FaLocationArrow className="text-[10px]" /> {event.location}
                    </h4>
                    <p className="text-white/85 text-sm md:text-base font-light leading-relaxed">
                      {event.story}
                    </p>
                  </motion.div>
                </div>

                {/* Left/Right Image side */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-10 mt-6 md:mt-0 flex items-center justify-center">
                  {event.image ? (
                    /* Single Image Layout (Real Photo) */
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                      className="relative max-w-[280px] md:max-w-[340px] group w-full"
                    >
                      <div className="absolute inset-0 bg-romantic-rose/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="p-3 bg-white/5 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col items-center">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="rounded-xl w-full object-cover aspect-[4/5] group-hover:scale-[1.02] transition-transform duration-500 select-none"
                        />
                        {event.caption && (
                          <p className="font-handwritten text-xl text-rosegold-light text-glow-gold pt-3 select-none">
                            {event.caption}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ) : event.images ? (
                    /* Dual Image Layout (Adiyogi Ride) */
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                      className="relative max-w-[380px] w-full p-4 bg-white/5 border border-white/10 rounded-2xl shadow-2xl flex flex-col items-center group"
                    >
                      <div className="grid grid-cols-2 gap-3 w-full">
                        <img
                          src={event.images[0]}
                          alt={`${event.title} Selfie`}
                          className="rounded-xl w-full object-cover aspect-[4/5] group-hover:scale-[1.02] transition-transform duration-500 select-none"
                        />
                        <img
                          src={event.images[1]}
                          alt={`${event.title} Hands`}
                          className="rounded-xl w-full object-cover aspect-[4/5] group-hover:scale-[1.02] transition-transform duration-500 select-none"
                        />
                      </div>
                      {event.caption && (
                        <p className="font-handwritten text-2xl text-rosegold-light text-glow-gold pt-4 select-none">
                          {event.caption}
                        </p>
                      )}
                    </motion.div>
                  ) : event.isJealous ? (
                    /* Cute animation card for Jealous phase */
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                      whileHover={{ x: [0, -4, 4, -4, 4, 0] }} // Playful shaking animation
                      className="p-8 rounded-2xl glass-panel text-center max-w-[300px] relative overflow-hidden border border-red-500/20 cursor-pointer shadow-xl"
                    >
                      <div className="text-red-400 text-5xl mb-4 flex justify-center animate-bounce">
                        👿
                      </div>
                      <p className="font-handwritten text-2xl text-white text-glow-rose leading-relaxed">
                        "I used to count the seconds whenever you talked to anyone else..."
                      </p>
                      <p className="text-xs text-white/50 mt-4 italic font-light font-sans">— Confessions of my heart 🙈</p>
                    </motion.div>
                  ) : event.isProposal ? (
                    /* Proposal Day romantic visuals */
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                      className="p-8 rounded-2xl glass-panel text-center max-w-[320px] relative overflow-hidden border border-romantic-rose/30 shadow-2xl flex flex-col items-center justify-center"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-romantic-rose/15 to-transparent animate-pulse-slow -z-10" />
                      <div className="text-romantic-rose text-5xl mb-4 flex justify-center animate-pulse">
                        💍❤️
                      </div>
                      <p className="font-handwritten text-3xl text-white text-glow-rose leading-relaxed font-bold">
                        "She said Yes!"
                      </p>
                      <p className="text-sm text-white/70 mt-2 font-light font-sans leading-relaxed">
                        The moment my world became perfect.
                      </p>
                    </motion.div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
