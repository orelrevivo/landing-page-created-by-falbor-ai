import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-black/10 text-xs font-mono uppercase tracking-widest"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
            </span>
            Available for new projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-[7rem] font-extrabold leading-[0.9] tracking-tighter mb-8"
          >
            WE BUILD <br />
            <span className="text-stroke">DIGITAL</span> PRODUCTS <br />
            THAT SCALE.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <p className="text-xl md:text-2xl text-black/60 max-w-xl leading-relaxed">
              Falbor is a digital product studio. We partner with founders and companies 
              to design, build, and ship software that works.
            </p>
            
            <motion.div 
              whileHover={{ rotate: 45 }}
              className="w-24 h-24 rounded-full border border-black flex items-center justify-center cursor-pointer group"
            >
              <ArrowDownRight size={40} className="group-hover:scale-110 transition-transform" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Grid Background */}
      <div className="absolute inset-0 -z-10 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '40px 40px' }}>
      </div>
    </section>
  );
}