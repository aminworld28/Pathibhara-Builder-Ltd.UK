import { motion } from "motion/react";
import { HardHat } from "lucide-react";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      <div className="flex flex-col items-center">
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-16 h-16 bg-brand-accent rounded-2xl flex items-center justify-center text-zinc-900 shadow-xl mb-6"
        >
          <HardHat size={32} />
        </motion.div>
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 animate-pulse">
            Pathibhara Excellence
          </span>
      </div>
    </div>
  );
}
