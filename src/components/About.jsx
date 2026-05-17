import React from 'react';
import { motion } from 'framer-motion';
import { Code, Bot, Server, Zap } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: <Code className="text-brand-neon w-8 h-8 mb-4" />,
      title: "Modern Frontend",
      description: "Building responsive, animated, and premium UI experiences with React and Tailwind CSS."
    },
    {
      icon: <Server className="text-brand-purple w-8 h-8 mb-4" />,
      title: "Backend API",
      description: "Creating robust REST APIs using Node.js, Express, and Supabase for seamless data flow."
    },
    {
      icon: <Bot className="text-brand-neon w-8 h-8 mb-4" />,
      title: "Automation Bots",
      description: "Developing intelligent Telegram bots for automated ordering, customer service, and more."
    },
    {
      icon: <Zap className="text-brand-purple w-8 h-8 mb-4" />,
      title: "Web Tools",
      description: "Crafting practical web utilities like media downloaders and temporary email generators."
    }
  ];

  return (
    <section id="about" className="w-full py-24 px-6 relative z-10 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-brand-neon">Me</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          I bridge the gap between aesthetics and functionality. With a strong focus on automation and clean code, I build tools that simplify tasks and interfaces that captivate users.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="glass-card p-8 rounded-2xl border border-white/5 hover:border-brand-neon/50 transition-colors group"
          >
            <div className="transform group-hover:scale-110 transition-transform duration-300">
              {card.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{card.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{card.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;
