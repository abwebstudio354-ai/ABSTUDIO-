import React, { useState } from "react";
import { useContent } from "../../context/ContentContext";
import { X, Save, LogOut, Settings } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function AdminModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { content, updateContent, isAdmin, login, logout } = useContent();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [localContent, setLocalContent] = useState(content);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      setError("");
    } else {
      setError("Invalid credentials");
    }
  };

  const handleSave = () => {
    updateContent(localContent);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          ></motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden bg-slate-900 border border-white/10 rounded-3xl shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Settings size={20} className="text-blue-400" />
                <h2 className="text-xl font-bold font-heading">Admin Dashboard</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full outline-none">
                <X size={20} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8">
              {!isAdmin ? (
                <div className="max-w-md mx-auto py-12">
                  <h3 className="text-2xl font-bold mb-6 text-center leading-tight">Master Control Access</h3>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <input
                      type="text"
                      placeholder="Username"
                      className="w-full bg-slate-800 border border-white/5 rounded-xl p-4 outline-none focus:border-blue-500"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full bg-slate-800 border border-white/5 rounded-xl p-4 outline-none focus:border-blue-500"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    {error && <p className="text-red-400 text-sm font-medium">{error}</p>}
                    <button className="w-full py-4 bg-blue-600 rounded-xl font-bold hover:bg-blue-500 transition-colors">
                      Authenticate
                    </button>
                  </form>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Hero Section */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400">Hero Section</h4>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-bold text-slate-500">Main Title</label>
                      <input
                        className="w-full bg-slate-800 border border-white/5 rounded-lg p-3 text-sm focus:border-blue-500 outline-none"
                        value={localContent.hero.title}
                        onChange={(e) => setLocalContent({...localContent, hero: {...localContent.hero, title: e.target.value}})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-bold text-slate-500">Subtitle</label>
                      <textarea
                        className="w-full bg-slate-800 border border-white/5 rounded-lg p-3 text-sm h-24 focus:border-blue-500 outline-none"
                        value={localContent.hero.subtitle}
                        onChange={(e) => setLocalContent({...localContent, hero: {...localContent.hero, subtitle: e.target.value}})}
                      />
                    </div>
                  </div>

                  {/* About Section */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400">About Section</h4>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-bold text-slate-500">Description</label>
                      <textarea
                        className="w-full bg-slate-800 border border-white/5 rounded-lg p-3 text-sm h-32 focus:border-blue-500 outline-none"
                        value={localContent.about.description}
                        onChange={(e) => setLocalContent({...localContent, about: {...localContent.about, description: e.target.value}})}
                      />
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-4 pt-4 md:col-span-2 border-t border-white/5">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400">Contact & Global Info</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-slate-500">Phone</label>
                        <input
                          className="w-full bg-slate-800 border border-white/5 rounded-lg p-3 text-sm focus:border-blue-500 outline-none"
                          value={localContent.contact.phone}
                          onChange={(e) => setLocalContent({...localContent, contact: {...localContent.contact, phone: e.target.value}})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-slate-500">Email</label>
                        <input
                          className="w-full bg-slate-800 border border-white/5 rounded-lg p-3 text-sm focus:border-blue-500 outline-none"
                          value={localContent.contact.email}
                          onChange={(e) => setLocalContent({...localContent, contact: {...localContent.contact, email: e.target.value}})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-slate-500">Business Hours</label>
                        <input
                          className="w-full bg-slate-800 border border-white/5 rounded-lg p-3 text-sm focus:border-blue-500 outline-none"
                          value={localContent.contact.hours}
                          onChange={(e) => setLocalContent({...localContent, contact: {...localContent.contact, hours: e.target.value}})}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {isAdmin && (
              <div className="p-6 border-t border-white/10 flex justify-between">
                <button
                  onClick={logout}
                  className="px-6 py-2 border border-red-500/30 text-red-400 rounded-xl flex items-center space-x-2 text-sm font-bold hover:bg-red-500/10"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
                <button
                  onClick={handleSave}
                  className="px-8 py-2 bg-blue-600 text-white rounded-xl flex items-center space-x-2 text-sm font-bold hover:bg-blue-500"
                >
                  <Save size={16} />
                  <span>Save Changes</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
