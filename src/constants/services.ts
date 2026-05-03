import { HardHat, Ruler, Building2, Paintbrush, Zap, Droplets, Construction, Waves, Utensils } from "lucide-react";

export interface Service {
  slug: string;
  id: string;
  icon: any;
  title: string;
  tagline: string;
  desc: string;
  longDesc: string;
  features: string[];
  image: string;
}

export const servicesData: Service[] = [
  {
    slug: "civil-construction",
    id: "roofing", // Mapping requested names where applicable
    icon: HardHat,
    title: "Roofing & Civil Construction",
    tagline: "Foundation to Summit",
    desc: "Complete structural engineering and high-durability roofing solutions for all property types.",
    longDesc: "Our roofing and civil construction division specializes in creating structures that stand the test of time and weather. From initial foundation pouring to the final shingle or industrial roof deck installation, we use the highest grade materials and surgical precision.",
    features: ["Industrial Roofing", "Steel Framing", "Concrete Foundations", "Leak Detection"],
    image: "https://images.unsplash.com/photo-1635424710928-0544e8bc1294?q=80&w=2070&auto=format&fit=crop"
  },
  {
    slug: "plumbing",
    id: "plumbing",
    icon: Droplets,
    title: "Master Plumbing Systems",
    tagline: "Infrastructure Integrity",
    desc: "Industrial-grade plumbing and drainage systems designed for high-capacity use.",
    longDesc: "Pathibhara Builder provides comprehensive plumbing solutions that go beyond simple repairs. We design and install complex hydraulic systems for commercial buildings and high-end residential estates, ensuring lifelong reliability and efficiency.",
    features: ["Stormwater Mgmt", "Water Heating", "Piping Systems", "Emergency Repairs"],
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?q=80&w=2070&auto=format&fit=crop"
  },
  {
    slug: "painting",
    id: "painting",
    icon: Paintbrush,
    title: "Precision Painting",
    tagline: "Aesthetic Perfection",
    desc: "Exquisite interior and exterior painting using premium materials and master techniques.",
    longDesc: "Our painting division focuses on the transformative power of color and finish. We utilize advanced spray techniques, artisanal hand-brushing, and weather-resistant coatings to provide a finish that is as durable as it is beautiful.",
    features: ["Interior Finishing", "Exterior Coatings", "Texture Design", "Protective Sealing"],
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    slug: "kitchen-bathroom",
    id: "kitchen-bathroom",
    icon: Utensils,
    title: "Kitchen & Bath Setup",
    tagline: "Bespoke Personal Spaces",
    desc: "Complete renovations and precision repairs for your most critical home environments.",
    longDesc: "We transform kitchens and bathrooms into luxurious, functional retreats. Our 'Setup & Repair' approach means we handle everything from custom cabinetry and high-end tiling to minor repairs and appliance integration.",
    features: ["Custom Cabinetry", "Master Tiling", "Fixture Installation", "Space Optimization"],
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop"
  },
  {
    slug: "waterproofing",
    id: "waterproofing",
    icon: Waves,
    title: "Advanced Waterproofing",
    tagline: "Lifetime Moisture Protection",
    desc: "Cutting-edge waterproofing techniques to protect your structure's longevity.",
    longDesc: "Stop water damage before it starts. Our deep-penetration waterproofing systems protect basements, balconies, and roofs using chemical membranes and structural sealants that exceed industry standards.",
    features: ["Basement Tanking", "Deck Sealing", "Efflorescence Control", "Drainage Systems"],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"
  },
  {
    slug: "architectural-planning",
    id: "planning",
    icon: Ruler,
    title: "Architectural Planning",
    tagline: "Design & Blueprinting",
    desc: "Precise CAD modeling and aesthetic design strategies that push the boundaries of modern architecture.",
    longDesc: "Before a single brick is laid, our architects map out every millimeter. We provide 3D walkthroughs, structural analysis, and feasibility studies to ensure your vision is both beautiful and buildable.",
    features: ["3D Rendering", "Structural Analysis", "Regulatory Compliance", "BIM Modeling"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
  }
];
