import React, { useState } from "react";
import { motion } from "motion/react";
import { Clock, Phone, Mail, MapPin } from "lucide-react";
import { useContent } from "../../context/ContentContext";

export default function Contact() {
  const { content } = useContent();
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    phone: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    
    // Web3Forms integration
    const payload = {
      access_key: "d11c8e5c-22d9-4bad-8688-fbe27b19d4a9",
      name: formData.name,
      businessName: formData.businessName,
      phone: formData.phone,
      message: formData.message,
      subject: `New Lead: ${formData.businessName || formData.name}`
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });
      
      const result = await response.json();
      
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", businessName: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 bg-blue-600 rounded-3xl shadow-xl shadow-blue-600/20">
              <h3 className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-4 flex items-center space-x-2">
                <Clock size={14} />
                <span>Availability</span>
              </h3>
              <p className="text-2xl font-bold text-white mb-2">{content.contact.hours}</p>
              <div className="inline-flex items-center space-x-2 px-2 py-1 bg-blue-500 text-white text-[10px] rounded uppercase font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-100 animate-pulse"></span>
                <span>Open for Consultations</span>
              </div>
              <p className="mt-4 text-xs text-blue-100 font-medium opacity-80 leading-relaxed italic">
                * We are closed from 6:00 AM – 1:00 PM. All inquiries will be handled promptly during business hours.
              </p>
            </div>

            <div className="glass p-8 rounded-3xl space-y-6">
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">Official Line</p>
                <p className="text-2xl font-bold text-blue-400">{content.contact.phone}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">Email Us</p>
                <p className="text-lg font-medium">{content.contact.email}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 glass p-10 rounded-3xl">
            <h2 className="text-3xl font-heading font-bold mb-8">Start Your Growth Journey</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Business Name</label>
                <input 
                  type="text" 
                  placeholder="Acme Corp"
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  value={formData.businessName}
                  onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="9702622622"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Your Message</label>
                <textarea 
                  placeholder="Briefly describe your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm h-32 focus:outline-none focus:border-blue-500 transition-colors"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit"
                disabled={status === "sending"}
                className="md:col-span-2 py-4 bg-white text-black font-bold rounded-xl hover:bg-slate-200 transition-all disabled:opacity-50"
              >
                {status === "idle" && "Submit Request"}
                {status === "sending" && "Sending Message..."}
                {status === "success" && "Message Sent Successfully!"}
                {status === "error" && "Error Sending! Try Again."}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
