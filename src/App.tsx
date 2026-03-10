import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-black z-[60] origin-left" 
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Marquee Section */}
        <div className="py-12 bg-black overflow-hidden whitespace-nowrap">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 text-6xl md:text-8xl font-black text-white/10 uppercase"
          >
            <span>Product First</span>
            <span>Scale Engineering</span>
            <span>Design Thinking</span>
            <span>Zero to One</span>
            <span>Product First</span>
            <span>Scale Engineering</span>
          </motion.div>
        </div>

        <Portfolio />
        
        <Services />
        
        {/* Simple About Section / Quote */}
        <section id="about" className="py-24 bg-white border-y border-black/5">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
                "Software is only as good as the problems it solves and the speed at which it ships."
              </h2>
              <div className="w-12 h-1 bg-black mx-auto mb-6"></div>
              <p className="font-mono uppercase text-sm tracking-widest text-black/40">Our Philosophy</p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}