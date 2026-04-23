import React from "react";
import { motion } from "motion/react";
import { useContent } from "../../context/ContentContext";

export default function About() {
  const { content } = useContent();
  return (
    <section id="about" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] -ml-20 -mt-20"></div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative p-1 bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl"
            >
              <div className="bg-[#11111d] rounded-[22px] p-8 md:p-12">
                <div className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-6">Visionary Leadership</div>
                <div className="flex items-center space-x-6 mb-8">
                  <div className="flex -space-x-4">
                    <div className="w-16 h-16 rounded-full bg-blue-600 border-4 border-[#11111d] flex items-center justify-center font-bold text-xl shadow-lg">BP</div>
                    <div className="w-16 h-16 rounded-full bg-blue-800 border-4 border-[#11111d] flex items-center justify-center font-bold text-xl shadow-lg">AS</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">Basista Pandey & Anuj Sapkota</h4>
                    <p className="text-xs text-slate-500 italic uppercase tracking-wider mt-1">Founders & Growth Strategists</p>
                  </div>
                </div>
                <p className="text-slate-400 leading-relaxed text-lg mb-8 italic font-light">
                  "At AB Web Studio, we don't just build websites. We scale businesses. Our mission is to bridge the gap between premium design and technical excellence to drive real results for our B2B partners."
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass p-4 rounded-2xl text-center">
                    <p className="text-2xl font-bold text-blue-400">Premium</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Quality</p>
                  </div>
                  <div className="glass p-4 rounded-2xl text-center">
                    <p className="text-2xl font-bold text-blue-400">Elite</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Standard</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-heading font-bold">{content.about.title}</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              {content.about.description}
            </p>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="mt-1 w-6 h-6 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold text-xs shrink-0">1</div>
                <div>
                  <h4 className="font-bold mb-1">Our Mission</h4>
                  <p className="text-sm text-slate-500 font-medium">{content.about.mission}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="mt-1 w-6 h-6 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold text-xs shrink-0">2</div>
                <div>
                  <h4 className="font-bold mb-1">Our Vision</h4>
                  <p className="text-sm text-slate-500 font-medium">{content.about.vision}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
