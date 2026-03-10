import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "Quantum Pay",
    category: "Fintech / Web App",
    image: "https://images.unsplash.com/photo-1614850523296-e811d9cd0755?auto=format&fit=crop&q=80&w=1200",
    color: "#f3f3f3"
  },
  {
    title: "EcoSphere",
    category: "SaaS / Branding",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200",
    color: "#fafafa"
  },
  {
    title: "Nova CRM",
    category: "Enterprise / AI",
    image: "https://images.unsplash.com/photo-1551288049-bbbda536ad80?auto=format&fit=crop&q=80&w=1200",
    color: "#f5f5f5"
  },
  {
    title: "Aura Health",
    category: "Mobile / Wellness",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
    color: "#ffffff"
  }
];

export default function Portfolio() {
  return (
    <section id="work" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase">Selected Work</h2>
          <div className="hidden md:block text-sm font-mono uppercase text-black/40">Projects / 2024</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/5] bg-gray-100 mb-6">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold uppercase tracking-tight mb-1">{project.title}</h3>
                  <p className="text-sm font-mono uppercase text-black/50">{project.category}</p>
                </div>
                <div className="text-xs font-bold uppercase border-b border-black py-1">View Project</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}