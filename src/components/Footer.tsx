import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin, Github, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer id="contact" className="pt-24 pb-12 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          <div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-8">
              Let's build <br />something.
            </h2>
            <p className="text-xl text-black/60 mb-8 max-w-sm">
              We're currently taking on new projects for Q3 & Q4 2024. Reach out and let's chat.
            </p>
            <motion.a
              href="mailto:hello@base44.com"
              whileHover={{ x: 10 }}
              className="text-2xl md:text-4xl font-bold border-b-2 border-black pb-2 inline-block"
            >
              hello@falbor.com
            </motion.a>
          </div>

          <div className="flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold uppercase text-xs mb-4 tracking-widest text-black/40">Sitemap</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="font-medium hover:underline">Work</a></li>
                  <li><a href="#" className="font-medium hover:underline">Services</a></li>
                  <li><a href="#" className="font-medium hover:underline">About</a></li>
                  <li><a href="#" className="font-medium hover:underline">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold uppercase text-xs mb-4 tracking-widest text-black/40">Social</h4>
                <div className="flex gap-4">
                  <Instagram size={20} className="hover:text-black/60 cursor-pointer" />
                  <Twitter size={20} className="hover:text-black/60 cursor-pointer" />
                  <Linkedin size={20} className="hover:text-black/60 cursor-pointer" />
                  <Github size={20} className="hover:text-black/60 cursor-pointer" />
                </div>
              </div>
            </div>

            <div className="mt-16 flex justify-end">
              <button 
                onClick={scrollToTop}
                className="w-16 h-16 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all group"
              >
                <ArrowUp className="group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono uppercase text-black/40">
          <p>© 2026 Falbor Studio. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
          <p>Made with precision by AI</p>
        </div>
      </div>
    </footer>
  );
}