import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Path to your logo in the public directory
const LOGO_PATH = "/logo.ico";

const quotes = [
  "The scariest moment is always just before you start. — Stephen King",
  "There is no greater agony than bearing an untold story inside you. — Maya Angelou",
  "You can make anything by writing. — C.S. Lewis",
  "Start writing, no matter what. — Louis L'Amour",
  "The first draft is just you telling yourself the story. — Terry Pratchett",
  "Writing is its own reward. — Henry Miller",
  "Don't tell me the moon is shining; show me the glint of light on broken glass. — Anton Chekhov",
  "You fail only if you stop writing. — Ray Bradbury",
  "There are no rules for good writing except one: write what you care about. — Neil Gaiman",
  "A word after a word after a word is power. — Margaret Atwood",
  "The purpose of a writer is not to say what we all can say, but what we are unable to say. — Anaïs Nin",
  "If there's a book that you want to read, but it hasn't been written yet, then you must write it. — Toni Morrison",
  "The difference between the almost right word and the right word is... the difference between the lightning bug and the lightning. — Mark Twain"
];

export default function TornaPreloader({ loading }) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [currentQuoteText, setCurrentQuoteText] = useState("");
  const [show, setShow] = useState(true);
  const [isTyping, setIsTyping] = useState(false);

  // Effect to hide the preloader after content loads - faster transition
  useEffect(() => {
    if (!loading) {
      const timeout = setTimeout(() => setShow(false), 200); // Reduced from 400ms
      return () => clearTimeout(timeout);
    }
  }, [loading]);

  // Effect to manage quote cycling and typing animation - optimized
  useEffect(() => {
    if (!loading) return;

    const startTyping = (text) => {
      setIsTyping(true);
      let i = 0;
      const typeInterval = setInterval(() => {
        if (i < text.length) {
          setCurrentQuoteText(text.substring(0, i + 1));
          i++;
        } else {
          clearInterval(typeInterval);
          setIsTyping(false);
          // After typing, wait before switching to next quote - reduced wait time
          setTimeout(() => {
            let nextIdx;
            do {
              nextIdx = Math.floor(Math.random() * quotes.length);
            } while (nextIdx === quoteIdx && quotes.length > 1);
            setQuoteIdx(nextIdx);
          }, 2000); // Reduced from 3000ms
        }
      }, 25); // Reduced from 30ms for faster typing
      return typeInterval;
    };

    const currentQuote = quotes[quoteIdx];
    const typingTimeout = startTyping(currentQuote);

    return () => {
      // Clear any pending typing intervals on unmount or dependency change
      if (typingTimeout) clearInterval(typingTimeout);
    };
  }, [quoteIdx, loading]); // Depend on quoteIdx to trigger new typing animation

  if (!show) return null;

  // Optimized animation variants for the dots
  const dotVariants = {
    initial: { opacity: 0, scale: 0.5 },
    animate: {
      opacity: [0, 1, 0], // Fade in and out
      scale: [0.5, 1.2, 0.5], // Scale up and down
      transition: {
        duration: 1.2, // Reduced from 1.5s
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-neutral-950 text-neutral-100 transition-opacity duration-200 ease-out">
      {/* Optimized Animated Logo with Circular Halo */}
      <div className="relative mb-6 flex items-center justify-center"> {/* Reduced margin */}
        {/* White/Gradient Halo - Ring 1 (Inner, faster pulse) */}
        <AnimatePresence>
          <motion.div
            className="absolute rounded-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: [0.8, 1.1, 0.8], // Scale up and down for a pulse
              opacity: [0, 0.4, 0], // Fade in and out
              rotate: [0, 360], // Subtle rotation
            }}
            transition={{
              duration: 1.5, // Reduced from 2s
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: 0.3, // Reduced from 0.5s
            }}
            style={{
              width: "120px",
              height: "120px",
              background: "radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 70%)",
            }}
          />
        </AnimatePresence>
        {/* White/Gradient Halo - Ring 2 (Outer, slower pulse) */}
        <AnimatePresence>
          <motion.div
            className="absolute rounded-full"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{
              scale: [0.7, 1.2, 0.7],
              opacity: [0, 0.2, 0],
              rotate: [360, 0], // Subtle counter-rotation
            }}
            transition={{
              duration: 2, // Reduced from 3s
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.2, // Reduced from 0.3s
              repeatDelay: 0.3, // Reduced from 0.5s
            }}
            style={{
              width: "160px",
              height: "160px",
              background: "radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%)",
            }}
          />
        </AnimatePresence>

        {/* Your Logo */}
        <motion.img
          src={LOGO_PATH}
          alt="Your Logo"
          className="w-20 h-20 md:w-24 md:h-24 object-contain relative z-10" // z-10 ensures logo is above halos
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }} // Reduced from 0.8s
        />
      </div>

      {/* Loading Indicator Text */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }} // Reduced durations
        className="text-xl md:text-2xl font-semibold tracking-wide text-neutral-200 mb-3" // Reduced margin
      >
        Loading
      </motion.p>

      {/* Optimized Motivational Quote with Typing Effect */}
      <div className="relative h-16 flex items-center justify-center w-full max-w-xl select-none overflow-hidden"> {/* Reduced height */}
        <motion.p
          className="absolute w-full text-center px-4 text-lg italic text-neutral-400 min-h-[2em]" // Reduced min-height
          key={quoteIdx} // Key change ensures re-render and re-typing
        >
          {currentQuoteText}
          {isTyping && (
            <motion.span
              className="inline-block w-2 bg-neutral-400 h-5 ml-1 align-middle"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }} // Reduced from 0.8s
            />
          )}
        </motion.p>
      </div>

      {/* Optimized Pulsing Dots Loader */}
      <div className="mt-8 flex space-x-2"> {/* Reduced spacing and margin */}
        <motion.div
          className="w-3 h-3 rounded-full bg-gradient-to-tr from-white to-gray-300" // Reduced size
          variants={dotVariants}
          initial="initial"
          animate="animate"
          transition={{ ...dotVariants.animate.transition, delay: 0 }} // First dot, no additional delay
        />
        <motion.div
          className="w-3 h-3 rounded-full bg-gradient-to-tr from-gray-300 to-gray-500" // Reduced size
          variants={dotVariants}
          initial="initial"
          animate="animate"
          transition={{ ...dotVariants.animate.transition, delay: 0.15 }} // Reduced delay
        />
        <motion.div
          className="w-3 h-3 rounded-full bg-gradient-to-tr from-gray-500 to-gray-700" // Reduced size
          variants={dotVariants}
          initial="initial"
          animate="animate"
          transition={{ ...dotVariants.animate.transition, delay: 0.3 }} // Reduced delay
        />
      </div>
    </div>
  );
}