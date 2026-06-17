import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaPause } from 'react-icons/fa';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const playerRef = useRef(null);

  useEffect(() => {
    // If the YT script is not yet loaded, add it
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

      // Callback YT calls when loaded
      window.onYouTubeIframeAPIReady = () => {
        initPlayer();
      };
    } else {
      initPlayer();
    }

    function initPlayer() {
      // Check if container element exists first
      const container = document.getElementById('youtube-player');
      if (!container) return;

      playerRef.current = new window.YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: 'rOUuGvJkBrQ',
        playerVars: {
          autoplay: 0,
          loop: 1,
          playlist: 'rOUuGvJkBrQ', // Required to loop a single video
          controls: 0,
          showinfo: 0,
          rel: 0,
        },
        events: {
          onReady: () => {
            setIsReady(true);
          },
          onStateChange: (event) => {
            // Handle loop redundancy
            if (event.data === window.YT.PlayerState.ENDED && playerRef.current) {
              playerRef.current.playVideo();
            }
          }
        }
      });
    }

    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, []);

  const togglePlay = () => {
    if (!playerRef.current || !isReady) return;

    if (isPlaying) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3">
      {/* Hidden YouTube Container */}
      <div id="youtube-player" className="hidden pointer-events-none" />

      {/* Floating Button */}
      <motion.button
        onClick={togglePlay}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-full bg-gradient-to-r from-romantic-deepPink to-romantic-rose text-white flex items-center justify-center shadow-lg hover:shadow-romantic-rose/40 border border-white/20 transition-all focus:outline-none z-50 cursor-pointer"
      >
        {isPlaying ? <FaPause size={14} /> : <FaPlay size={14} className="ml-0.5" />}
      </motion.button>

      {/* Music visualizer bars */}
      {isPlaying && (
        <div className="flex items-end gap-0.5 h-6 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 z-40 select-none">
          <motion.span
            animate={{ height: [4, 16, 4] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-0.5 bg-romantic-deepPink rounded-full"
          />
          <motion.span
            animate={{ height: [6, 20, 6] }}
            transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            className="w-0.5 bg-romantic-rose rounded-full"
          />
          <motion.span
            animate={{ height: [3, 12, 3] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="w-0.5 bg-rosegold-light rounded-full"
          />
          <motion.span
            animate={{ height: [5, 18, 5] }}
            transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut', delay: 0.1 }}
            className="w-0.5 bg-romantic-purple rounded-full"
          />
        </div>
      )}
    </div>
  );
}
