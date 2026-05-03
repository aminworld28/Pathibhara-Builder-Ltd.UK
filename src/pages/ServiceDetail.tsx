import { useParams, Link, Navigate } from "react-router-dom";
import { servicesData as fallbackServices } from "@/src/constants/services";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, ChevronLeft, ShieldCheck, Clock, Hammer, HardHat, Zap, PencilRuler, Shield, Droplets, Paintbrush, Utensils, Waves } from "lucide-react";
import { SEO } from "@/src/components/layout/SEO";
import { useEffect, useState } from "react";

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

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchServiceDetail = async () => {
      try {
        const res = await fetch(`/api/services/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setService({
            ...data,
            icon: ICON_MAP[data.iconName] || HardHat,
            features: data.details || []
          });
        } else {
          const fallback = fallbackServices.find(s => s.slug === slug);
          setService(fallback || null);
        }
      } catch (err) {
        console.error("Failed to fetch service detail", err);
        const fallback = fallbackServices.find(s => s.slug === slug);
        setService(fallback || null);
      } finally {
        setIsLoading(false);
      }
    };
    fetchServiceDetail();
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 bg-zinc-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-accent border-t-zinc-900 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = service.icon;

  return (
    <div className="pt-32 pb-24 bg-zinc-100 min-h-screen font-sans">
      <SEO 
        title={service.title}
        description={service.desc}
        ogImage={service.image}
        ogType="article"
      />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Back Link */}
        <Link 
          to="/services" 
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-zinc-900 transition-colors mb-12 text-[10px] uppercase font-black tracking-widest group"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Services
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Info - Bento Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-8 bg-zinc-900 rounded-[2.5rem] p-12 text-white shadow-2xl relative overflow-hidden h-full flex flex-col justify-center min-h-[500px]"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
            <div className="relative z-10">
              <div className="bg-brand-accent text-zinc-900 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Icon className="w-8 h-8" />
              </div>
              <span className="text-brand-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">{service.tagline}</span>
              <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight italic">{service.title}</h1>
              <p className="text-xl text-zinc-400 font-medium leading-relaxed max-w-2xl mb-12 italic">
                {service.longDesc || service.desc}
              </p>
              <div className="flex flex-wrap gap-4">
                {service.features?.map((feature: string) => (
                  <div key={feature} className="bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-xl flex items-center gap-2 text-xs font-bold uppercase tracking-widest border border-white/10 transition-colors hover:bg-white/20">
                    <CheckCircle2 className="w-4 h-4 text-brand-accent" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Image & CTA - Bento Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-8 h-full">
            {/* Image Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl aspect-square relative group border border-zinc-200"
            >
              <img 
                src={service.image} 
                alt={`${service.title} - ${service.tagline} by Pathibhara Builder`} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </motion.div>

            {/* Book Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-brand-accent rounded-[2.5rem] p-10 shadow-xl border-b-[6px] border-amber-600 flex flex-col justify-between flex-grow min-h-[300px]"
            >
              <div>
                <h3 className="text-3xl font-black text-zinc-900 mb-6 leading-tight">Ready to Start?</h3>
                <p className="text-amber-900 font-bold text-sm leading-relaxed mb-10 opacity-70 italic">
                  Book a specialized consultation for our {service.title} services today. Guaranteed response within 24 hours.
                </p>
              </div>
              <Link 
                to="/contact" 
                className="w-full bg-zinc-900 text-white py-5 rounded-2xl flex items-center justify-center gap-3 font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-lg"
              >
                Book Now <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Stats Summary Bento Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {[
            { icon: ShieldCheck, title: "Certified Expertise", desc: "Fully licensed and insured professionals for peace of mind." },
            { icon: Clock, title: "Efficiency First", desc: "Minimized downtime through precision project management." },
            { icon: Hammer, title: "Legacy Materials", desc: "We only use industrial-grade components in all our builds." },
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white border border-zinc-200 rounded-[2rem] p-10 shadow-sm flex items-start gap-6 group hover:shadow-md transition-all"
            >
              <div className="bg-zinc-50 w-12 h-12 rounded-xl flex items-center justify-center text-zinc-400 group-hover:bg-amber-100 group-hover:text-brand-accent transition-colors shrink-0">
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg mb-2 text-zinc-900">{item.title}</h4>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium italic">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
