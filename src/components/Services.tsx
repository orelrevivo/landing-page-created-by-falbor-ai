import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Zap, Globe, Cpu, BarChart } from 'lucide-react';

const services = [
  {
    title: "Product Strategy",
    description: "Defining the 'what' and 'why' before building. Market research and product roadmapping.",
    icon: BarChart
  },
  {
    title: "UI/UX Design",
    description: "Creating intuitive, high-conversion interfaces with a focus on usability and aesthetics.",
    icon: Palette
  },
  {
    title: "Web Engineering",
    description: "Building fast, reliable web applications using React, Next.js, and modern tech stacks.",
    icon: Code
  },
  {
    title: "Mobile Apps",
    description: "Native and cross-platform mobile development for iOS and Android.",
    icon: Globe
  },
  {
    title: "AI Integration",
    description: "Integrating LLMs and custom AI models into your existing product ecosystem.",
    icon: Cpu
  },
  {
    title: "Performance",
    description: "Optimizing existing systems for speed, scalability, and technical SEO.",
    icon: Zap
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">Capabilities</h2>
          <p className="text-xl text-white/60 leading-relaxed">
            From zero to one, or one to one hundred. We provide the technical expertise 
            and design thinking to bring complex ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 border border-white/10 hover:border-white/30 transition-colors group"
            >
              <service.icon className="mb-6 text-white group-hover:scale-110 transition-transform" size={32} />
              <h3 className="text-xl font-bold uppercase mb-4 tracking-tight">{service.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}