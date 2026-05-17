import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center px-6 overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 mask-image-b" />

      <div className="max-w-4xl w-full flex flex-col items-center text-center z-10 mt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-brand-neon text-sm font-medium border border-brand-neon/30"
        >
          <Terminal size={16} />
          <span>Available for Freelance Work</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
        >
          Building Modern <br className="hidden md:block" />
          <span className="text-gradient">Digital Experiences</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl"
        >
          Hi, I'm PadangDev. A Fullstack Developer & Automation Builder specializing in web tools, Telegram bots, and scalable API integrations.
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a href="#projects" className="px-8 py-4 rounded-xl bg-gradient-to-r from-brand-neon to-brand-purple text-white font-semibold hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all flex items-center justify-center gap-2">
            View Projects <ArrowRight size={20} />
          </a>
          <a href="#contact" className="px-8 py-4 rounded-xl glass hover:bg-white/10 transition-all font-semibold flex items-center justify-center">
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 md:left-32 w-24 h-24 bg-brand-neon/20 rounded-full blur-xl"
      />
      <motion.div 
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-10 md:right-32 w-32 h-32 bg-brand-purple/20 rounded-full blur-xl"
      />
    </section>
  );
};

export default Hero;
