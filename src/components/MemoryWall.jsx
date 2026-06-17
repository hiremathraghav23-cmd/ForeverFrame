import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaStar, FaMusic, FaCamera, FaPlus, FaTrash, FaThumbtack } from 'react-icons/fa';

export default function MemoryWall() {
  const [notes, setNotes] = useState([]);
  const [newText, setNewText] = useState('');
  const [selectedColor, setSelectedColor] = useState('bg-[#ffb3c1]/20 border-[#ff4d6d]/40 text-[#ff4d6d]');
  const [selectedIcon, setSelectedIcon] = useState('heart');

  const defaultNotes = [
    {
      id: 1,
      text: "Remember when we wore our matching RCB jerseys and cheered together? Best match day ever! 🏏❤️",
      icon: 'heart',
      color: 'bg-[#ffb3c1]/20 border-[#ff4d6d]/40 text-[#ff4d6d]',
      date: 'Oct 26, 2024',
    },
    {
      id: 2,
      text: "Our quiet walk in the flower garden holding hands. Time stood still and I felt so incredibly at peace with you. 🌸✨",
      icon: 'star',
      color: 'bg-[#e8c5fc]/20 border-[#c084fc]/40 text-[#c084fc]',
      date: 'Nov 12, 2024',
    },
    {
      id: 3,
      text: "Late night talks sitting on the bench, sharing warm tea and dreaming about building a future together. ☕🌙",
      icon: 'music',
      color: 'bg-[#fed7aa]/20 border-[#f97316]/40 text-[#f97316]',
      date: 'Dec 05, 2024',
    }
  ];

  useEffect(() => {
    const savedNotes = localStorage.getItem('memory_wall_notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    } else {
      setNotes(defaultNotes);
    }
  }, []);

  const saveNotes = (updatedNotes) => {
    setNotes(updatedNotes);
    localStorage.setItem('memory_wall_notes', JSON.stringify(updatedNotes));
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newText.trim()) return;

    const newNote = {
      id: Date.now(),
      text: newText,
      icon: selectedIcon,
      color: selectedColor,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    const updated = [newNote, ...notes];
    saveNotes(updated);
    setNewText('');
  };

  const handleDeleteNote = (id) => {
    const updated = notes.filter((note) => note.id !== id);
    saveNotes(updated);
  };

  const colors = [
    { class: 'bg-[#ffb3c1]/20 border-[#ff4d6d]/40 text-[#ff4d6d]', preview: 'bg-[#ff4d6d]' },
    { class: 'bg-[#e8c5fc]/20 border-[#c084fc]/40 text-[#c084fc]', preview: 'bg-[#c084fc]' },
    { class: 'bg-[#fed7aa]/20 border-[#f97316]/40 text-[#f97316]', preview: 'bg-[#f97316]' },
    { class: 'bg-[#bbf7d0]/20 border-[#22c55e]/40 text-[#22c55e]', preview: 'bg-[#22c55e]' },
  ];

  const icons = [
    { name: 'heart', icon: <FaHeart /> },
    { name: 'star', icon: <FaStar /> },
    { name: 'music', icon: <FaMusic /> },
    { name: 'camera', icon: <FaCamera /> },
  ];

  const getIconComponent = (name) => {
    switch (name) {
      case 'star': return <FaStar className="text-sm" />;
      case 'music': return <FaMusic className="text-sm" />;
      case 'camera': return <FaCamera className="text-sm" />;
      default: return <FaHeart className="text-sm" />;
    }
  };

  return (
    <section id="memories" className="py-24 px-6 md:px-16 bg-[#180a29] relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-[20%] left-[-10%] w-[300px] h-[300px] bg-romantic-rose/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-title text-white">Our Memory Wall</h2>
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-romantic-deepPink to-transparent mx-auto mt-4" />
            <p className="text-white/60 font-handwritten text-2xl mt-3 text-glow-rose">Pin a new memory to our board...</p>
          </motion.div>
        </div>

        {/* Board layout */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Add Memory Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3 glass-panel p-6 rounded-2xl border border-white/10"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <FaThumbtack className="text-romantic-rose rotate-45" /> Pin a New Note
            </h3>

            <form onSubmit={handleAddNote} className="space-y-5">
              <textarea
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                placeholder="Type a favorite moment or cute note here..."
                maxLength={180}
                required
                className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-3 text-white placeholder-white/35 font-sans text-sm focus:outline-none focus:border-romantic-deepPink transition-colors resize-none"
              />

              {/* Color selector */}
              <div>
                <label className="text-xs font-semibold text-white/70 block mb-2 select-none uppercase tracking-wider">
                  Select Note Color
                </label>
                <div className="flex gap-3">
                  {colors.map((c) => (
                    <button
                      key={c.class}
                      type="button"
                      onClick={() => setSelectedColor(c.class)}
                      className={`w-7 h-7 rounded-full transition-transform duration-200 hover:scale-110 ${c.preview} ${
                        selectedColor === c.class ? 'ring-2 ring-white scale-110' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Icon selector */}
              <div>
                <label className="text-xs font-semibold text-white/70 block mb-2 select-none uppercase tracking-wider">
                  Select Icon
                </label>
                <div className="flex gap-4">
                  {icons.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSelectedIcon(item.name)}
                      className={`p-2.5 rounded-xl border transition-all duration-200 hover:scale-105 ${
                        selectedIcon === item.name
                          ? 'border-romantic-rose bg-romantic-rose/20 text-white shadow-lg'
                          : 'border-white/10 bg-white/5 text-white/60'
                      }`}
                    >
                      {item.icon}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-romantic-deepPink to-romantic-rose text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-romantic-rose/30 transition-all duration-300 transform active:scale-95"
              >
                <FaPlus size={14} /> Pin Memory
              </button>
            </form>
          </motion.div>

          {/* Sticky Notes Grid */}
          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 min-h-[300px]">
              <AnimatePresence>
                {notes.map((note) => (
                  <motion.div
                    key={note.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className={`p-6 rounded-2xl border backdrop-blur-sm shadow-xl relative group flex flex-col justify-between ${note.color}`}
                    style={{ minHeight: '160px' }}
                  >
                    {/* Thumbtack pin */}
                    <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 text-white/20 group-hover:text-romantic-rose transition-colors">
                      <FaThumbtack size={16} className="rotate-45" />
                    </div>

                    {/* Delete button (shows on hover) */}
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="absolute top-3 right-3 text-white/40 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-200"
                    >
                      <FaTrash size={12} />
                    </button>

                    {/* Note text */}
                    <p className="font-handwritten text-xl leading-relaxed mt-2 text-white">
                      {note.text}
                    </p>

                    {/* Bottom Metadata */}
                    <div className="flex justify-between items-center mt-4 pt-3 border-t border-white/5 text-xs opacity-75">
                      <span className="font-light">{note.date}</span>
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/5">
                        {getIconComponent(note.icon)}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {notes.length === 0 && (
              <div className="flex flex-col items-center justify-center h-[200px] text-white/30 space-y-2">
                <FaThumbtack size={28} className="rotate-45 text-white/10" />
                <p className="font-light text-sm">No notes pinned yet. Be the first to pin a memory!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
