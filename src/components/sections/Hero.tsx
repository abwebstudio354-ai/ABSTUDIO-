import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

import { useContent } from "../../context/ContentContext";

export default function Hero() {
  const { content } = useContent();
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden min-h-[80vh] flex items-center">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -mr-40 -mt-40 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-blue/5 rounded-full blur-[100px] -ml-20 -mb-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles size={14} />
            <span>Scale Your Business Faster</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-heading font-bold leading-[1.1] mb-8">
            {content.hero.title}
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            {content.hero.subtitle}
          </p>

          <div className="mt-16 flex items-center space-x-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500 overflow-hidden whitespace-nowrap">
            <span className="font-heading text-lg font-bold">B2B STRATEGY</span>
            <span className="font-heading text-lg font-bold">SEO OPTIMIZED</span>
            <span className="font-heading text-lg font-bold">HIGH CONVERSION</span>
            <span className="font-heading text-lg font-bold">FAST DELIVERY</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
