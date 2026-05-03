import { ArrowRight, HardHat, Zap, PencilRuler, Shield, Droplets, Paintbrush, Utensils, Waves } from "lucide-react";
import { Link } from "react-router-dom";
import { servicesData as fallbackServices } from "@/src/constants/services";
import { SEO } from "@/src/components/layout/SEO";
import { useQuery } from "@tanstack/react-query";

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

const fetchServices = async () => {
  const res = await fetch("/api/services");
  if (!res.ok) throw new Error("Network response was not ok");
  const data = await res.json();
  
  if (data && data.length > 0) {
    return data.map((s: any) => ({
      ...s,
      icon: ICON_MAP[s.iconName] || HardHat,
      features: s.details || [] // Map details to features for compatibility
    }));
  }
  
  return fallbackServices.map((s: any) => ({
    ...s,
    icon: ICON_MAP[s.iconName] || HardHat,
    features: s.features || []
  }));
};

export default function Services() {
  const { data: services = [], isLoading } = useQuery({
    queryKey: ["services"],
    queryFn: fetchServices,
  });

  return (
    <div className="pt-32 pb-24 bg-zinc-50 min-h-screen">
      <SEO 
        title="Industrial & Residential Services"
        description="Explore our range of professional construction services, from civil engineering and master plumbing to precision painting and advanced waterproofing."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 italic">Engineering <span className="text-brand-accent not-italic">Limitless</span> Possibilities</h1>
          <p className="text-xl text-neutral-600 leading-relaxed font-light font-medium italic">
            From groundbreaking infrastructure to intricate interior finishes, we provide a holistic construction ecosystem designed to deliver perfection.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-brand-accent border-t-zinc-900 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service: any, idx: number) => (
              <Link 
                key={service.slug || idx} 
                to={`/services/${service.slug}`}
                className="bento-card p-10 bg-white hover:bg-neutral-50 transition-all group flex flex-col h-full rounded-[2.5rem] cursor-pointer border border-zinc-100 shadow-sm"
              >
                <div className="bg-zinc-900 text-brand-accent w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg">
                  <service.icon className="h-8 w-8" />
                </div>
                <span className="text-zinc-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block">{service.tagline}</span>
                <h3 className="text-3xl font-display font-bold mb-6 text-zinc-900 group-hover:text-brand-accent transition-colors">{service.title}</h3>
                <p className="text-zinc-500 mb-8 leading-relaxed text-sm font-medium italic">{service.desc}</p>
                
                <div className="mt-auto pt-8 border-t border-zinc-100 flex justify-between items-center">
                  <div className="flex gap-2">
                    {service.features?.slice(0, 2).map((f: string) => (
                      <div key={f} className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-[0.1em] px-3 py-1.5 bg-zinc-100 rounded-full text-zinc-500">
                        {f}
                      </div>
                    ))}
                  </div>
                  <ArrowRight className="w-5 h-5 text-zinc-300 group-hover:text-brand-accent transition-all group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Process Section */}
        <div className="mt-32">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-bold mb-4">Our Methodical Approach</h2>
            <div className="h-1 w-20 bg-brand-accent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { step: "01", title: "Discovery", desc: "Consulting on vision, budget, and regulatory feasibility." },
              { step: "02", title: "Strategy", desc: "Comprehensive architectural and engineering blueprints." },
              { step: "03", title: "Execution", desc: "Precision construction managed by elite project leads." },
              { step: "04", title: "Handoff", desc: "Rigorous quality audits and final project delivery." },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="text-7xl font-display font-black text-neutral-100 absolute -top-10 -left-6 z-0">{item.step}</div>
                <div className="relative z-10">
                  <h4 className="text-xl font-bold mb-4 text-brand-primary">{item.title}</h4>
                  <p className="text-neutral-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-32 p-12 md:p-20 bg-brand-primary rounded-sm text-white flex flex-col md:flex-row items-center gap-12 justify-between border-b-8 border-brand-accent">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Need a Specialized Solution?</h2>
            <p className="text-gray-400">We handle custom requests and non-standard architectural requirements with the same level of excellence.</p>
          </div>
          <Link to="/contact" className="bg-brand-accent text-brand-primary px-10 py-5 rounded-sm font-bold text-lg hover:bg-white transition-all whitespace-nowrap">
            Consult With Us
          </Link>
        </div>
      </div>
    </div>
  );
}
