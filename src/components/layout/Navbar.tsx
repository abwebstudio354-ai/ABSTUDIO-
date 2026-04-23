import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LayoutGrid, Users, Briefcase, Phone, Mail, Clock, ShieldCheck, Zap, Menu, X, ArrowRight, Lock } from "lucide-react";
import { cn } from "../../lib/utils";
import AdminModal from "../admin/AdminModal";
import { useContent } from "../../context/ContentContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const { isAdmin } = useContent();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-brand-dark/80 backdrop-blur-lg border-b border-white/10" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/20 italic transform group-hover:scale-110 transition-transform">
            AB
          </div>
          <span className="text-lg font-heading font-bold tracking-tight">AB Web Studio</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="h-4 w-px bg-slate-800"></div>
          <button 
            onClick={() => setAdminModalOpen(true)}
            className={cn(
              "px-5 py-2 border rounded-full transition-all font-medium text-sm flex items-center space-x-2",
              isAdmin 
                ? "bg-blue-600 border-blue-500 text-white" 
                : "border-slate-700 hover:bg-slate-800 hover:border-slate-500 text-slate-300"
            )}
          >
            {isAdmin ? <span>Dashboard</span> : <Lock size={14} />}
            {!isAdmin && <span>Admin Login</span>}
          </button>
        </div>

        {/* Admin Modal */}
        <AdminModal isOpen={adminModalOpen} onClose={() => setAdminModalOpen(false)} />

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-100"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-dark border-b border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-slate-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full py-3 bg-blue-600 rounded-xl font-bold">Admin Login</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
