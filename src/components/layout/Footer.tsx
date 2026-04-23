import { motion } from "motion/react";
import { Instagram, Linkedin, Twitter, Mail, Phone, Globe } from "lucide-react";
import { useContent } from "../../context/ContentContext";

export default function Footer() {
  const { content } = useContent();
  return (
    <footer className="pt-24 pb-12 px-6 border-t border-white/5 bg-[#05050a]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center font-bold text-xl italic shadow-lg">AB</div>
              <span className="text-lg font-heading font-bold tracking-tight">AB Web Studio</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Leading the charge in premium B2B development with a focus on speed, conversion, and elegant architecture.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-blue-600 transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-blue-600 transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-blue-600 transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Services</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Business Development</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">UI/UX Optimization</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">SEO Mastery</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Landing Page Alpha</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Company</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Our Vision</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Process</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Founders</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Client Log</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Direct Contact</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-blue-400" />
                <span>{content.contact.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-blue-400" />
                <span>{content.contact.email}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Globe size={16} className="text-blue-400" />
                <span>AB Global Portfolio</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">
            &copy; {new Date().getFullYear()} AB WEB STUDIO. POWERED BY AB GLOBAL SERVICES.
          </p>
          <div className="flex space-x-6 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
