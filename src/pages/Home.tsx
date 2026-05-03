import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Star, Shield, Clock, HardHat, Construction, PencilRuler, Zap, BadgePercent, Timer, ChevronRight, Droplets, Paintbrush, Hammer, Utensils, Waves } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "@/src/components/layout/SEO";
import { servicesData as fallbackServices } from "@/src/constants/services";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchOffers } from "./Offers";

const ICON_MAP: Record<string, any> = {
  HardHat,
  Zap,
  PencilRuler,
  Shield,
  Droplets,
  Paintbrush,
  Utensils,
  Waves
};

const homeOffers = [
  {
    title: "15% Summer Infrastructure Discount",
    desc: "Valid on all commercial site surveys booked before August 30th.",
    code: "SUMMER15",
    color: "bg-brand-accent"
  },
  {
    title: "Eco-Friendly Painting Promo",
    desc: "Get free low-VOC upgrade on all residential painting projects.",
    code: "ECOPAINT24",
    color: "bg-zinc-900"
  }
];

const fetchServices = async () => {
  const res = await fetch("/api/services");
  if (!res.ok) throw new Error("Network response was not ok");
  const data = await res.json();
  
  if (data && data.length > 0) {
    return data.slice(0, 6).map((s: any) => ({
      ...s,
      icon: ICON_MAP[s.iconName] || HardHat
    }));
  }
  
  return fallbackServices.slice(0, 6).map((s: any) => ({
    ...s,
    icon: ICON_MAP[s.iconName] || HardHat
  }));
};

export default function Home() {
  const { data: services = [], isLoading: servicesLoading } = useQuery({
    queryKey: ["services-home"],
    queryFn: fetchServices,
  });

  const { data: offers = homeOffers, isLoading: offersLoading } = useQuery({
    queryKey: ["offers"],
    queryFn: fetchOffers,
  });

  const [currentOfferIdx, setCurrentOfferIdx] = useState(0);
  const isLoading = servicesLoading || offersLoading;

  // Auto-slide offers
  useEffect(() => {
    if (offers.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentOfferIdx(prev => (prev + 1) % offers.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [offers.length]);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Pathibhara Builder Ltd",
    "image": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Central London Hub",
      "addressLocality": "London",
      "addressRegion": "Greater London",
      "postalCode": "SW1A 1AA",
      "addressCountry": "GB"
    },
    "url": "https://pathibharabuilder.co.uk",
    "telephone": "+44-20-7946-0000",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
      }
    ],
    "priceRange": "£££"
  };

  return (
    <div className="bg-zinc-50 min-h-screen pt-24 pb-16">
      <SEO 
        title="Premium UK Construction & Residential Building"
        description="Pathibhara Builder Ltd provides world-class UK construction, residential building, precision painting, and structural renovation solutions. Excellence across the United Kingdom."
        schema={localBusinessSchema}
      />

      {/* 1. Featured Offers Section (Single Slider Section) */}
      <section className="px-4 md:px-8 mt-4 md:mt-6">
        <div className="max-w-7xl mx-auto">
          {offers.length > 0 && (
            <div className="relative overflow-hidden group rounded-[1.5rem] md:rounded-[2.5rem] shadow-xl border-2 md:border-4 border-white min-h-[460px] md:min-h-[400px] bg-zinc-900">
              <AnimatePresence mode="wait">
                <motion.div
                  key={offers[currentOfferIdx]._id || currentOfferIdx}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.6, ease: "circOut" }}
                  style={{ willChange: "transform, opacity" }}
                  className="bg-zinc-900 text-white p-6 md:p-12 flex flex-col md:flex-row items-center gap-6 md:gap-8 relative overflow-hidden h-full"
                >
                  <div className="flex-1 relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-accent text-zinc-900 rounded-lg text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] mb-4 md:mb-6">
                      <BadgePercent className="w-3 h-3 md:w-4 md:h-4" />
                      Priority Access Offer
                    </div>
                    <h2 className="text-2xl md:text-5xl font-black mb-3 md:mb-4 leading-[1.1] md:leading-[1] italic">
                      {offers[currentOfferIdx].title}
                    </h2>
                    <p className="text-sm md:text-lg text-zinc-400 font-medium italic mb-6 md:mb-8 max-w-lg">
                      {offers[currentOfferIdx].description || offers[currentOfferIdx].desc}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 md:gap-5">
                      <div className="px-4 py-2 md:px-5 py-3 border-2 border-dashed border-zinc-700 rounded-xl bg-zinc-800">
                         <span className="text-xl md:text-2xl font-black text-brand-accent font-mono">{offers[currentOfferIdx].discount || offers[currentOfferIdx].code}</span>
                      </div>
                      <Link 
                        to="/contact" 
                        className="px-6 py-3 md:px-8 py-4 bg-white text-zinc-900 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest hover:bg-brand-accent transition-all flex items-center gap-2"
                      >
                        Claim Now <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                  
                  <div className="flex-1 relative z-10 w-full md:w-auto hidden md:block">
                    <div className="aspect-[4/3] bg-zinc-800 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                      <Construction className="w-32 h-32 text-zinc-700 opacity-20 transform rotate-12" />
                      <div className="absolute inset-0 p-6 flex flex-col justify-end">
                         <div className="bg-zinc-900/80 backdrop-blur-md p-4 rounded-xl border border-white/10">
                            <p className="text-brand-accent font-black text-xl mb-0.5">{offers[currentOfferIdx].discount}</p>
                            <p className="text-zinc-500 text-[8px] uppercase font-bold tracking-widest">Instant Deduction Applied</p>
                         </div>
                      </div>
                    </div>
                  </div>

                  {/* Decorative background icon */}
                  <div className="absolute -right-16 -bottom-16 opacity-5 transform rotate-12">
                    <Hammer className="w-64 h-64" />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Dots */}
              {offers.length > 1 && (
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                  {offers.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentOfferIdx(i)}
                      className={`h-1 transition-all duration-300 rounded-full ${i === currentOfferIdx ? 'w-8 bg-brand-accent' : 'w-2 bg-zinc-700'}`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 2. Our Services Section */}
      <section className="px-4 md:px-8 mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <span className="text-brand-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Master Craftsmanship</span>
              <h2 className="text-4xl md:text-6xl font-black text-zinc-900 leading-tight">Our Core Services</h2>
              <p className="text-zinc-500 font-medium text-lg mt-4 italic">
                From structural foundations to aesthetic finishing, we deliver clinical precision at every scale.
              </p>
            </div>
            <Link to="/services" className="px-8 py-4 border-2 border-zinc-900 text-zinc-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-zinc-900 hover:text-white transition-all">
              All Expertise
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="w-10 h-10 border-4 border-brand-accent border-t-zinc-900 rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, idx) => (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative bg-white rounded-[2.5rem] overflow-hidden border border-zinc-200 hover:border-brand-accent transition-all duration-500 shadow-sm hover:shadow-xl"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute top-6 left-6 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-zinc-900 shadow-lg z-20">
                      <service.icon className="w-6 h-6" />
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <h3 className="text-xl font-black text-zinc-900 mb-2">{service.title}</h3>
                    <p className="text-zinc-500 text-sm font-medium mb-6 line-clamp-2 italic">{service.desc}</p>
                    <Link 
                      to={`/services/${service.slug}`} 
                      className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-brand-accent transition-colors"
                    >
                      Examine Specs <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Social Proof & Efficiency */}
      <section className="px-4 md:px-8 mt-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          {/* Stats */}
{/* Stats Section Commented Out - Fresher for now
          <div className="flex-1 bg-brand-accent rounded-[2.5rem] p-12 relative overflow-hidden flex flex-col justify-center min-h-[400px]">
             <div className="relative z-10">
               <div className="flex items-baseline gap-2">
                 <span className="text-6xl md:text-8xl font-black text-zinc-900">12</span>
                 <span className="text-xl font-black text-zinc-900 uppercase">Years</span>
               </div>
               <p className="text-sm font-black uppercase tracking-widest text-amber-900/60 mt-2">Undefeated Market Leadership</p>
               
               <div className="mt-12 grid grid-cols-2 gap-8">
                 <div>
                   <p className="text-3xl font-black text-zinc-900">425+</p>
                   <p className="text-[10px] font-bold uppercase tracking-widest text-amber-900/60 leading-tight mt-1">Built Structures</p>
                 </div>
                 <div>
                   <p className="text-3xl font-black text-zinc-900">0</p>
                   <p className="text-[10px] font-bold uppercase tracking-widest text-amber-900/60 leading-tight mt-1">Safety Failures</p>
                 </div>
               </div>
             </div>
             <Shield className="absolute -right-12 -bottom-12 w-64 h-64 text-zinc-900 opacity-5 transform -rotate-12" />
          </div>
          */}

          {/* Testimonial Box */}
          <div className="flex-1 bg-zinc-900 rounded-[2.5rem] p-12 text-white relative flex flex-col justify-center min-h-[400px]">
            <div className="flex gap-1 mb-8">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 text-brand-accent fill-brand-accent" />)}
            </div>
            <h3 className="text-2xl md:text-3xl font-black italic mb-8 leading-relaxed">
              "Their surgical precision in both infrastructure and aesthetic finishing sets Pathibhara Builder on a different plane of existence."
            </h3>
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center font-black text-brand-accent">JS</div>
               <div>
                 <p className="font-black text-sm uppercase tracking-widest">Jameson Sterling</p>
                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em]">Lead Architect, Sterling Partners</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 md:px-8 mt-24 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="bg-zinc-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-12">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-fixed opacity-10"></div>
            
            <div className="relative z-10 max-w-2xl">
              <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-xs block mb-6">Call to Action</span>
              <h2 className="text-4xl md:text-6xl font-black leading-[1.1] mb-8">
                The Blueprint for Your <span className="text-brand-accent">Ambition</span>.
              </h2>
              <p className="text-zinc-400 font-medium text-lg leading-relaxed">
                Connect with our advisors today for a structural evaluation that redefines your expectations of built quality.
              </p>
            </div>

            <div className="relative z-10 flex flex-col gap-6 w-full md:w-auto">
              <Link 
                to="/contact" 
                className="group px-12 py-6 bg-brand-accent text-zinc-900 font-black rounded-2xl flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,191,0,0.3)]"
              >
                Inquire Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
              <div className="flex flex-col items-center md:items-end">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">Technical Support</span>
                <a href="tel:+15550928112" className="text-2xl font-black hover:text-brand-accent transition-colors">+1 (555) 0928-112</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
