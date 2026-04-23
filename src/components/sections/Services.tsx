import React from "react";
import { motion } from "motion/react";
import { Laptop, Layout, Zap, Search, Phone, Instagram, Linkedin, Twitter, ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";

export default function Services() {
  const services = [
    {
      title: "Business Website Development",
      description: "High-converting enterprise sites tailored for your specific industry goals.",
      icon: <Laptop className="text-blue-400" size={32} />,
      color: "from-blue-500/20 to-blue-600/20"
    },
    {
      title: "Landing Page Design",
      description: "Laser-focused landing pages engineered for maximum sales and leads.",
      icon: <Layout className="text-blue-500" size={32} />,
      color: "from-indigo-500/20 to-blue-500/20"
    },
    {
      title: "UI/UX Optimization",
      description: "Data-driven user journeys that eliminate friction and boost engagement.",
      icon: <Zap className="text-blue-300" size={32} />,
      color: "from-cyan-500/20 to-blue-500/20"
    },
    {
      title: "SEO & Speed Tuning",
      description: "Blazing fast load times and search engine visibility for organic growth.",
      icon: <Search className="text-blue-600" size={32} />,
      color: "from-blue-600/20 to-indigo-600/20"
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Our Core Expertise</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We don't just build sites; we build business growth engines using the latest tech stacks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl hover:border-blue-500/30 transition-all group flex flex-col items-start"
            >
              <div className={cn("p-4 rounded-2xl bg-gradient-to-br mb-6 group-hover:scale-110 transition-transform", service.color)}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <button className="mt-auto text-blue-400 text-xs font-bold uppercase tracking-widest flex items-center space-x-2 group-hover:text-blue-300">
                <span>Learn More</span>
                <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
