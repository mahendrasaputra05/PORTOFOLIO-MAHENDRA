import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Media Downloader",
      description: "A fast and reliable downloader for TikTok and Instagram. Built with a modern UI and robust API integration for seamless media extraction.",
      image: "/assets/media_downloader.png",
      tags: ["React", "Tailwind CSS", "Node.js", "REST API"],
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "Telegram Auto Order Bot",
      description: "An automated Telegram bot complete with a payment gateway and auto-delivery system for digital products.",
      image: "/assets/telegram_bot.png",
      tags: ["Node.js", "Telegram API", "Supabase", "Payment Gateway"],
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "Temp Mail Generator",
      description: "A secure temporary email generator featuring a real-time inbox system for quick and private email verification.",
      image: "/assets/temp_mail.png",
      tags: ["React", "JavaScript", "Realtime API"],
      demoLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <section id="projects" className="w-full py-24 px-6 relative z-10 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-brand-neon">Projects</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          A selection of my recent work focusing on automation, utility tools, and modern web apps.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glass-card rounded-2xl overflow-hidden border border-white/10 group hover:border-brand-neon/50 transition-all duration-300 flex flex-col"
          >
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-brand-bg/20 group-hover:bg-transparent transition-all z-10" />
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            
            <div className="p-6 flex-grow flex flex-col">
              <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-brand-neon transition-colors">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-6 flex-grow">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, i) => (
                  <span key={i} className="text-xs font-medium px-2 py-1 rounded bg-white/5 text-gray-300 border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a 
                  href={project.demoLink}
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-brand-neon/10 text-brand-neon hover:bg-brand-neon hover:text-brand-bg font-semibold transition-all text-sm"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
                <a 
                  href={project.githubLink}
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg glass hover:bg-white/10 transition-all font-semibold text-sm"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0c-2.7-1.8-3.9-1.4-3.9-1.4a5.5 5.5 0 0 0-.1 3.8 5.5 5.5 0 0 0-1.5 3.8c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path></svg> GitHub
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
