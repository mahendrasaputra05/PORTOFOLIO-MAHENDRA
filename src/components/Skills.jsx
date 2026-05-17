import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { name: 'HTML', color: 'hover:shadow-[#e34c26]' },
    { name: 'CSS', color: 'hover:shadow-[#264de4]' },
    { name: 'JavaScript', color: 'hover:shadow-[#f7df1e]' },
    { name: 'React', color: 'hover:shadow-[#61dafb]' },
    { name: 'Node.js', color: 'hover:shadow-[#339933]' },
    { name: 'Tailwind CSS', color: 'hover:shadow-[#06b6d4]' },
    { name: 'Supabase', color: 'hover:shadow-[#3ecf8e]' },
    { name: 'Telegram Bot API', color: 'hover:shadow-[#0088cc]' },
    { name: 'REST API', color: 'hover:shadow-[#ff6c37]' },
    { name: 'GitHub', color: 'hover:shadow-[#ffffff]' }
  ];

  return (
    <section id="skills" className="w-full py-24 px-6 relative z-10 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">My <span className="text-brand-purple">Skills</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Technologies and tools I use to build modern digital products.
        </p>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-4 md:gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -5, scale: 1.05 }}
            className={`glass px-6 py-4 rounded-xl border border-white/10 cursor-pointer transition-all duration-300 font-medium ${skill.color} hover:border-white/30`}
          >
            {skill.name}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
