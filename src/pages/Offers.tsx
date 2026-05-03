import { BadgePercent, Timer, Construction, Home, Zap, ArrowRight, ShieldCheck, HardHat, Droplets, Paintbrush, Hammer } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "@/src/components/layout/SEO";
import { useQuery } from "@tanstack/react-query";

const ICON_MAP: Record<string, any> = {
  Home,
  BadgePercent,
  Zap,
  HardHat,
  Droplets,
  Paintbrush,
  Hammer
};

const fallbackOffers = [
  {
    iconName: "Home",
    title: "New Home Package",
    discount: "Free Design Consultation",
    description: "Complete architectural blueprinting included with any new residential construction agreement signed this quarter.",
    expiryDate: "2024-06-30",
    code: "ELITE-BLUEPRINT"
  },
  {
    iconName: "BadgePercent",
    title: "Commercial Refresh",
    discount: "15% Off Painting & Decor",
    description: "Transform your office space with premium finishes. Applicable for projects over 5,000 sq ft.",
    expiryDate: "2024-07-15",
    code: "OFFICE-15"
  }
];

export const fetchOffers = async () => {
  const res = await fetch("/api/offers");
  if (!res.ok) throw new Error("Network response was not ok");
  const data = await res.json();
  return data && data.length > 0 ? data : fallbackOffers;
};

export default function Offers() {
  const { data: offers = [], isLoading } = useQuery({
    queryKey: ["offers"],
    queryFn: fetchOffers,
  });

  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24 bg-zinc-50 min-h-screen">
      <SEO 
        title="Exclusive Construction Offers & Deals"
        description="Save on your next construction project with Pathibhara Builder Ltd. View our current promotions including free design consultations and energy efficiency discounts."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 md:mb-20">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-3 md:mb-4 block">Seasonal Perks</span>
          <h1 className="text-4xl md:text-7xl font-display font-bold mb-4 md:mb-8 italic leading-tight">Premium Value, <br /> <span className="text-brand-accent not-italic">Exceptional</span> Savings.</h1>
          <p className="text-lg md:text-xl text-neutral-600 max-w-3xl leading-relaxed italic font-medium">
            At Pathibhara Builder Ltd, we believe premium construction should be accessible. Explore our current limited-time incentives designed to help your budget go further.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-brand-accent border-t-zinc-900 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
            {offers.map((offer: any, idx: number) => {
              const Icon = ICON_MAP[offer.iconName] || BadgePercent;
              return (
                <div key={offer._id || idx} className="bg-white border border-zinc-200 p-6 md:p-10 rounded-2xl md:rounded-[2.5rem] hover:border-brand-accent transition-all group flex flex-col shadow-sm">
                  <div className="bg-zinc-900 text-brand-accent w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform shadow-lg">
                    <Icon className="h-6 w-6 md:h-8 md:h-8" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-display font-bold mb-2 text-zinc-900">{offer.title}</h3>
                  <div className="text-brand-accent font-black text-lg md:text-xl uppercase tracking-tight mb-4">{offer.discount || offer.code}</div>
                  <p className="text-zinc-500 text-xs md:text-sm leading-relaxed mb-6 md:mb-8 flex-grow font-medium italic">{offer.description || offer.desc}</p>
                  
                  <div className="pt-6 md:pt-8 border-t border-dashed border-zinc-200">
                    <div className="flex justify-between items-center text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-400 mb-4 md:mb-6">
                      <span className="flex items-center gap-1"><Timer className="h-4 w-4" /> {offer.expiryDate ? new Date(offer.expiryDate).toLocaleDateString() : 'Limited Time'}</span>
                      <span className="bg-zinc-100 px-3 py-1 rounded-lg text-zinc-900 font-mono">{offer.code || 'ACTIVE'}</span>
                    </div>
                    <Link to="/contact" className="w-full bg-zinc-900 text-white py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-[0.2em] text-center block hover:bg-brand-accent hover:text-zinc-900 transition-all shadow-lg">
                      Claim This Offer
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Loyalty Section */}
        <div className="bg-neutral-50 grid grid-cols-1 lg:grid-cols-2 gap-1px outline outline-1px outline-neutral-200 rounded-sm overflow-hidden">
          <div className="p-12 md:p-16 bg-white">
            <ShieldCheck className="h-12 w-12 text-brand-accent mb-8" />
            <h2 className="text-4xl font-display font-bold mb-6">Preferred Partner Program</h2>
            <p className="text-neutral-600 leading-relaxed mb-8">
              Join our exclusive loyalty program for repeat commercial clients and property developers. Enjoy volume discounts, priority scheduling, and dedicated account management.
            </p>
            <ul className="space-y-4 mb-10">
              {["Priority Project Scheduling", "Volume Material Procurement Discounts", "Dedicated Project Architect", "Extended Structural Warranty"].map(li => (
                <li key={li} className="flex items-center gap-3 text-sm font-bold text-neutral-500">
                  <div className="h-2 w-2 bg-brand-accent rounded-full" />
                  {li}
                </li>
              ))}
            </ul>
            <button className="bg-brand-primary text-white px-8 py-4 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-brand-primary/90 transition-all">
              Apply Now
            </button>
          </div>
          <div className="relative h-64 lg:h-auto">
            <img 
              src="https://images.unsplash.com/photo-1541913051-111e8133179b?q=80&w=2070&auto=format&fit=crop" 
              className="w-full h-full object-cover"
              alt="Pathibhara Builder professional service team onsite"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-primary/40 flex items-center justify-center p-12 text-center">
              <div className="bg-white/90 backdrop-blur p-8 rounded-sm max-w-sm">
                <BadgePercent className="h-10 w-10 text-brand-accent mx-auto mb-4" />
                <h4 className="text-xl font-display font-bold text-brand-primary mb-2">Referral Reward</h4>
                <p className="text-sm text-neutral-600">Refer a client to us and receive a $500 Amazon Gift Card upon contract signing.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
