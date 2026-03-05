import React, { useEffect, useState } from 'react';
// Removed motion, useScroll, useTransform as animations are no longer needed
import { Linkedin, Sun, Moon, MapPin, University, Lightbulb, Code } from 'lucide-react';
import { FiSunrise } from "react-icons/fi";
import { Helmet } from 'react-helmet';


const Creator = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Apply dark/light mode class to the root HTML element
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Removed all animation variants as per request

  return (
    <div className={`min-h-screen font-sans relative overflow-hidden bg-gradient-to-br transition-colors duration-700 ${darkMode ? 'from-gray-950 to-black text-gray-100' : 'from-gray-50 to-gray-200 text-gray-900'}`}>
      {/* Dark/Light Mode Toggle */}

      <Helmet>
              <title>OpenWrite | Creator </title>
              <meta
                name="description"
                content="Information of The Creator of this Amazing Environment"
              />
              <meta property="og:title" content="OpenWrite" />
              <meta property="og:description" content="Create and organize your writing projects with ease." />
               {/* <meta property="og:image" content="https://torna.tech/og-image.png" />
              <meta property="og:url" content="https://torna.tech/creator" /> */}
            </Helmet>
      

      {/* Complex Animated Background - Now static with refined colors */}
      <div
        // Removed style for translateY, scale as animations are no longer needed
        className="absolute inset-0 z-0 bg-space-pattern opacity-60 pointer-events-none"
      >
        {/* Layer 1: Subtle Grid/Lines */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        {/* Layer 2: Orbs/Nebula - Muted colors, static */}
        <div className="absolute inset-0 bg-gradient-radial-lg from-indigo-900/5 via-transparent to-cyan-900/5" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-900/5 rounded-full filter blur-3xl opacity-30" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-900/5 rounded-full filter blur-3xl opacity-30" />
        {/* Layer 3: Particle/Dust effect - controlled by custom CSS, now static */}
        <div className="absolute inset-0 custom-particles-static" />
      </div>

      {/* Main Content Area - Centered and Designed for Minimal Scroll */}
      <div className="relative z-10 min-h-screen flex items-center justify-center py-20 px-4 md:px-10">
        <div
          // Removed variants and animation props
          className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 backdrop-blur-lg bg-gray-800/15 rounded-3xl p-8 md:p-16 border border-gray-700/40 shadow-custom-super-deep transform-gpu transition-all duration-700"
        >
          {/* Left Column - Hero Text */}
          <div className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
            <h1
              className="text-8xl md:text-9xl font-extrabold tracking-tighter mb-2 text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400 leading-none drop-shadow-glow" // Black and white/dark gradient
              // Removed style for opacity
            >
              A Dream of OpenWrite
            </h1>
            
            {/* LinkedIn link as "Connect with Dev - LinkedIn link" */}
            <a
  href="https://www.linkedin.com/in/kandarpbhatt/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Connect with Dev on LinkedIn"
  className={`
    flex items-center gap-3 px-7 py-3 rounded-full border-2 border-sky-400/60
    font-mono text-xl md:text-2xl font-bold bg-transparent
    text-sky-400 hover:text-blue-100
    hover:bg-blue-900/20 hover:shadow-lg
    transition-all duration-300 group
  `}
>
  <Linkedin className="w-7 h-7 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
  <span>Connect on LinkedIn</span>
</a>

          </div>

          {/* Right Column - Combined Bio, Motivation, Vision */}
          <div
            // Removed variants and animation props
            className={`flex flex-col space-y-8 p-6 md:p-10 rounded-2xl shadow-custom-inner bg-gradient-to-br ${
              darkMode ? 'from-gray-700/20 to-gray-900/20 border border-gray-600/30' : 'from-blue-50/20 to-white/20 border border-blue-100/30'
            } backdrop-blur-xl transform-gpu transition-all duration-500 ease-in-out hover:scale-[1.005]`}
          >
            {/* Intro Bio */}
            <div // Removed variants
            >
              <h3 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-600 mb-2 inline-flex items-center"> {/* Muted to grayscale */}
                <Code className="mr-3 h-7 w-7 text-red-400" /> {/* Muted icon color */}
                The Architect
              </h3>
              <p className={`text-base md:text-lg leading-relaxed ${darkMode ? 'text-gray-200' : 'text-gray-800'} font-light`}>
                I'm <b className='text-sky-400'>Kandarp Bhatt</b>, an engineering student at <br /> <b className='text-green-400'>GTU - School of Engineering And Technology</b>. OPenWrite is my independent creation, born from a profound drive to build something meaningful, fueled by curiosity and joy.
              </p>
            </div>

            {/* Motivation */}
            <div // Removed variants
            >
              <h3 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-600 mb-2 inline-flex items-center"> {/* Muted to grayscale */}
                <Lightbulb className="mr-3 h-7 w-7 text-yellow-400" /> {/* Muted icon color */}
                The Genesis
              </h3>
              <p className={`text-base md:text-lg leading-relaxed ${darkMode ? 'text-gray-200' : 'text-gray-800'} font-light`}>
                OpenWrite began as my 'Point of Goodness' a passion to simplify complex ideas, design interfaces that truly flow, and craft tools I genuinely desire to use.
              </p>
            </div>

            {/* Vision / Future of Torna */}
            <div // Removed variants
            >
<h3 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-600 mb-2 inline-flex items-center">
  <FiSunrise className="mr-3 h-7 w-7 text-yellow-400" />
  The Horizon
</h3>




              <p className={`text-base md:text-lg leading-relaxed ${darkMode ? 'text-gray-200' : 'text-gray-800'} font-light`}>
                Currently a free, open model, OPenWrite's future is expansive. We're integrating advanced features, deeper AI, and evolving into a complete, scalable SaaS product that redefines expectations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Signature - Elegant and Integrated */}
      <footer
        // Removed variants and animation props
        className={`relative z-20 py-10 px-4 text-center ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}
      >
        <p className="text-lg md:text-xl font-mono mb-3">Independent. Built with precision and passion.</p>
        <div className="flex items-center justify-center space-x-8 mb-3">
          <a
            href="https://www.linkedin.com/in/kandarpbhatt/"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center text-lg md:text-xl ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-700 hover:text-blue-600'} transition-colors duration-300 hover:scale-105 transform-gpu`}
            aria-label="Kandarp Bhatt's LinkedIn Profile"
          >
            <Linkedin className="mr-2 h-6 w-6" />
            LinkedIn
          </a>
        </div>
        <p className="flex items-center justify-center text-sm md:text-base mb-1">
          <MapPin className="mr-2 h-4 w-4" />
          Ahmedabad, Gujarat
        </p>
        <p className="flex items-center justify-center text-sm md:text-base">
          <University className="mr-2 h-4 w-4" />
          GTU – School of Engineering and Technology
        </p>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 to-transparent pointer-events-none opacity-50 z-0" />
      </footer>

      {/* Custom Styles - All animations removed, colors refined */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;800;900&family=Fira+Code:wght@400;700&display=swap');

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: 'Inter', sans-serif;
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .font-mono {
          font-family: 'Fira Code', monospace;
        }

        /* Custom Shadows for depth (more like ui.aceternity style) */
        .shadow-custom-deep {
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 20px 60px rgba(0, 0, 0, 0.3), 0 40px 100px rgba(0, 0, 0, 0.2);
        }
        .shadow-custom-super-deep {
            box-shadow: 0 15px 50px rgba(0, 0, 0, 0.6), 0 30px 100px rgba(0, 0, 0, 0.5), 0 60px 150px rgba(0, 0, 0, 0.4);
        }
        .shadow-custom-inner {
            box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.4), inset 0 -2px 8px rgba(0, 0, 0, 0.2);
        }
        .drop-shadow-glow {
            filter: drop-shadow(0 0 8px rgba(0, 0, 0, 0.3)) drop-shadow(0 0 16px rgba(0, 0, 0, 0.2)); /* Muted to dark glow */
        }
        .drop-shadow-text {
            text-shadow: 0 0 8px rgba(0, 0, 0, 0.5);
        }

        /* Background Patterns (UI.aceternity inspired subtle textures) */
        .bg-space-pattern {
            background-image:
                radial-gradient(ellipse at 50% 0%, rgba(10, 10, 10, 0.3) 0%, transparent 70%), /* Grayscale muted */
                radial-gradient(ellipse at 50% 100%, rgba(10, 10, 10, 0.3) 0%, transparent 70%); /* Grayscale muted */
            background-size: cover;
            background-repeat: no-repeat;
            opacity: 0.8;
        }

        .bg-grid-pattern {
            background-image:
                linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), /* Very subtle grid */
                linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px); /* Very subtle grid */
            background-size: 50px 50px;
            background-position: center center;
        }

        /* Blob/Orb effects - now static and grayscale muted */
        /* Removed @keyframes for animations */
        /* Custom particles - now static */
        .custom-particles-static { /* Renamed class for clarity */
            position: absolute;
            width: 100%;
            height: 100%;
            pointer-events: none;
            background-image: radial-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), /* Very subtle white particles */
                              radial-gradient(rgba(255,255,255,0.02) 1px, transparent 1px);
            background-size: 30px 30px, 30px 30px;
            background-position: 0 0, 15px 15px;
            opacity: 0.05; /* Adjusted opacity for subtlety */
        }
      `}</style>
    </div>
  );
};

export default Creator;
