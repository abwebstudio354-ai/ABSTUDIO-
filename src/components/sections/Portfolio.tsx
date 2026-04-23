import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "FinTech Dashboard",
      category: "SaaS / Fintech",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      link: "#"
    },
    {
      title: "E-Commerce Alpha",
      category: "Retail / Growth",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      link: "#"
    },
    {
      title: "Real Estate Portal",
      category: "B2B / Leads",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
      link: "#"
    }
  ];

  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Elite Portfolio</h2>
            <p className="text-slate-400">
              A showcase of high-performance digital architectures we've built for our partners.
            </p>
          </div>
          <button className="px-6 py-3 border border-slate-700 rounded-xl hover:bg-slate-800 transition-all font-bold text-sm">
            View All Projects
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl aspect-[4/5] bg-slate-900 border border-white/5"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">{project.category}</p>
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <div className="flex space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <a href={project.link} className="p-3 bg-white text-black rounded-full hover:bg-blue-500 hover:text-white transition-all">
                    <ExternalLink size={18} />
                  </a>
                  <a href="#" className="p-3 bg-slate-800 text-white rounded-full hover:bg-blue-500 transition-all">
                    <Github size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
