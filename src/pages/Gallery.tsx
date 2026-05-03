import { useState, useEffect } from "react";
import { ArrowRight, Hammer, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { BeforeAfterSlider } from "@/src/components/ui/BeforeAfterSlider";
import { galleryData as fallbackGallery } from "@/src/constants/gallery";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";
import { SEO } from "@/src/components/layout/SEO";

const categories = [
  "All",
  "Roofing",
  "Plumbing",
  "Painting",
  "Kitchen/Bath",
  "Waterproofing",
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch("/api/gallery");
        const data = await res.json();
        if (data && data.length > 0) {
          setProjects(data);
        } else {
          setProjects(fallbackGallery);
        }
      } catch (err) {
        console.error("Failed to fetch gallery", err);
        setProjects(fallbackGallery);
      } finally {
        setIsLoading(false);
      }
    };
    fetchGallery();
  }, []);

  const filteredProjects = projects.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  return (
    <div className="pt-40 pb-24 bg-zinc-100 min-h-screen">
      <SEO 
        title="Project Showcase & Transformations"
        description="Browse through our before and after gallery showing major architectural restorations and modern infrastructure upgrades."
      />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-20">
          <span className="text-brand-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Transformation Gallery</span>
          <h1 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tight leading-none mb-8">
            Before & <span className="text-brand-accent italic">After.</span>
          </h1>
          <p className="text-xl text-zinc-500 max-w-2xl font-medium leading-relaxed">
            Witness the Pathibhara Builder approach to architectural restoration and modern infrastructure upgrades through our interactive comparison gallery.
          </p>
        </div>

        {/* Filter Bento Card */}
        <div className="bg-white p-6 rounded-[2rem] border border-zinc-200 mb-12 shadow-sm flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 mr-6 text-zinc-400 font-bold uppercase tracking-widest text-[10px]">
            <Filter className="w-4 h-4" />
            Filter By
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all",
                activeCategory === cat
                  ? "bg-zinc-900 text-white shadow-xl scale-105"
                  : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-brand-accent border-t-zinc-900 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  layout
                  key={project._id || project.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  style={{ willChange: "transform, opacity" }}
                  className="bg-white border border-zinc-200 rounded-[2.5rem] p-8 shadow-sm group hover:shadow-md transition-shadow"
                >
                  <div className="mb-6">
                    <BeforeAfterSlider 
                      beforeImage={project.beforeImage} 
                      afterImage={project.afterImage} 
                    />
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-brand-accent font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">
                        {project.category}
                      </span>
                      <h3 className="text-2xl font-black text-zinc-900 group-hover:text-brand-accent transition-colors leading-tight">
                        {project.title}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1 italic">Completed</p>
                      <p className="text-sm font-black text-zinc-900">{project.year || "2024"}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Interactive Tip Bento */}
        <div className="mt-12 bg-zinc-900 rounded-[2rem] p-8 text-white flex items-center justify-between shadow-2xl relative overflow-hidden border-l-8 border-brand-accent">
          <div className="relative z-10 flex items-center gap-6">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
              <ArrowRight className="w-6 h-6 text-brand-accent" />
            </div>
            <p className="font-bold text-zinc-300 text-sm italic">
              Slide the vertical bar to compare the structural transformation.
            </p>
          </div>
          <Hammer className="absolute -bottom-8 -right-8 w-40 h-40 text-white/5 rotate-12" />
        </div>
      </div>
    </div>
  );
}
