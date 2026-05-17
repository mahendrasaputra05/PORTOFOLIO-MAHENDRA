import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="w-full py-24 px-6 relative z-10 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Get in <span className="text-brand-purple">Touch</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Have an idea or a project in mind? Let's build something amazing together.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
          
          <a href="#" className="flex items-center gap-4 p-4 glass rounded-xl hover:border-brand-neon/50 transition-all group">
            <div className="w-12 h-12 rounded-full bg-brand-neon/10 flex items-center justify-center group-hover:bg-brand-neon/20 transition-colors">
              <Mail className="text-brand-neon" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Email</p>
              <p className="font-semibold">hello@padangdev.my.id</p>
            </div>
          </a>

          <a href="#" className="flex items-center gap-4 p-4 glass rounded-xl hover:border-[#0088cc]/50 transition-all group">
            <div className="w-12 h-12 rounded-full bg-[#0088cc]/10 flex items-center justify-center group-hover:bg-[#0088cc]/20 transition-colors">
              <Send className="text-[#0088cc]" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Telegram</p>
              <p className="font-semibold">@PadangDev</p>
            </div>
          </a>

          <a href="#" className="flex items-center gap-4 p-4 glass rounded-xl hover:border-[#25D366]/50 transition-all group">
            <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center group-hover:bg-[#25D366]/20 transition-colors">
              <MessageCircle className="text-[#25D366]" />
            </div>
            <div>
              <p className="text-sm text-gray-400">WhatsApp</p>
              <p className="font-semibold">+62 812-XXXX-XXXX</p>
            </div>
          </a>

          <a href="#" className="flex items-center gap-4 p-4 glass rounded-xl hover:border-white/50 transition-all group">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0c-2.7-1.8-3.9-1.4-3.9-1.4a5.5 5.5 0 0 0-.1 3.8 5.5 5.5 0 0 0-1.5 3.8c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path></svg>
            </div>
            <div>
              <p className="text-sm text-gray-400">GitHub</p>
              <p className="font-semibold">github.com/padangdev</p>
            </div>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form className="glass-card p-8 rounded-2xl border border-white/10 flex flex-col gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input 
                type="email" 
                placeholder="john@example.com"
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea 
                rows="4"
                placeholder="Tell me about your project..."
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all resize-none"
              ></textarea>
            </div>
            <button 
              type="button"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-purple to-brand-neon text-white font-bold hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all flex justify-center items-center gap-2 mt-2"
            >
              Send Message <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
