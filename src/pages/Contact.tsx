import { Phone, Mail, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { SEO } from "@/src/components/layout/SEO";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Residential Construction",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Failed to submit booking. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An error occurred. Please check your connection.");
    }
  };

  return (
    <div className="pt-32 pb-24">
      <SEO 
        title="Contact Us & Book a Consultation"
        description="Ready to start your project? Contact Pathibhara Builder Ltd today for master-grade UK construction, residential building, and architectural services. Fast response guaranteed."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div>
            <span className="text-brand-accent font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-8">Let's Discuss <br /> Your <span className="text-brand-accent">Next Project</span></h1>
            <p className="text-xl text-neutral-600 mb-12 leading-relaxed">
              Whether you're looking to build your dream home or renovate a commercial space, our expert team is ready to guide you through every step.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              {[
                { icon: Phone, title: "Our Phone", info: "+44 (0) 7741587017", desc: "Sun-Sat, 24 Hours" },
                { icon: Mail, title: "Our Email", info: "info@pathibharabuilder.co.uk", desc: "Fast response guaranteed" },
                { icon: MapPin, title: "Our Office", info: "SE182SJ 16 Alabama Street", desc: "London, UK" },
                { icon: Clock, title: "Working Hours", info: "08:00 - 17:00", desc: "Weekends by appointment" },
              ].map((item, idx) => (
                <div key={idx} className="p-6 bg-neutral-50 rounded-sm border border-neutral-100">
                  <item.icon className="h-6 w-6 text-brand-accent mb-4" />
                  <h3 className="font-bold text-neutral-400 text-xs uppercase tracking-widest mb-1">{item.title}</h3>
                  <div className="font-display font-bold text-lg mb-1">{item.info}</div>
                  <div className="text-xs text-neutral-500 font-medium">{item.desc}</div>
                </div>
              ))}
            </div>

        
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 md:p-12 shadow-2xl border-t-8 border-brand-accent rounded-[2.5rem]">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <div className="bg-green-50 text-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="h-10 w-10" />
                </div>
                <h2 className="text-3xl font-display font-bold mb-4">Request Sent!</h2>
                <p className="text-zinc-500">
                  Thank you for reaching out. One of our project managers will contact you within 24 hours to discuss the details.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-zinc-900 font-bold underline underline-offset-8 decoration-brand-accent"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 pl-4">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-zinc-50 border border-zinc-100 p-5 rounded-2xl focus:outline-none focus:border-brand-accent transition-all text-sm"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 pl-4">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-zinc-50 border border-zinc-100 p-5 rounded-2xl focus:outline-none focus:border-brand-accent transition-all text-sm"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 pl-4">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-zinc-50 border border-zinc-100 p-5 rounded-2xl focus:outline-none focus:border-brand-accent transition-all text-sm"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 pl-4">Interested Service</label>
                    <select 
                      className="w-full bg-zinc-50 border border-zinc-100 p-5 rounded-2xl focus:outline-none focus:border-brand-accent transition-all text-sm appearance-none"
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                    >
                      <option>Residential Construction</option>
                      <option>Commercial Renovation</option>
                      <option>Architectural Design</option>
                      <option>Industrial Planning</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 pl-4">Project Description</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Tell us about your vision..."
                    className="w-full bg-zinc-50 border border-zinc-100 p-5 rounded-2xl focus:outline-none focus:border-brand-accent transition-all resize-none text-sm"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-zinc-900 text-white py-6 rounded-2xl font-bold text-xs uppercase tracking-[0.3em] hover:bg-brand-accent transition-all flex items-center justify-center gap-3 active:scale-95 transform shadow-xl"
                >
                  <Send className="h-4 w-4" />
                  Send Quote Request
                </button>
                <p className="text-[10px] text-center text-neutral-400 uppercase tracking-widest leading-relaxed">
                  By submitting this form, you agree to our privacy policy and terms of service. We handle your data with architectural precision.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
