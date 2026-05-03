import React, { useState, useRef, useEffect } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
}

export function BeforeAfterSlider({ beforeImage, afterImage }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <div 
      ref={containerRef}
      className="relative aspect-video w-full rounded-2xl overflow-hidden cursor-ew-resize select-none border border-zinc-200"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {/* After Image (Background) */}
      <img 
        src={afterImage} 
        alt="After transformation" 
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
        referrerPolicy="no-referrer"
      />

      {/* Before Image (Top Layer) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden z-10" 
        style={{ 
          width: `${sliderPosition}%`,
          willChange: "width"
        }}
      >
        <div 
          className="absolute inset-0 aspect-video h-full" 
          style={{ width: containerWidth > 0 ? containerWidth : "auto" }}
        >
           <img 
            src={beforeImage} 
            alt="Before transformation" 
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute top-4 left-4 bg-zinc-900/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full z-20 whitespace-nowrap">
          Before
        </div>
      </div>

      {/* Slider Bar */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white z-30 shadow-2xl"
        style={{ 
          left: 0,
          transform: `translateX(${sliderPosition}%)`,
          willChange: "transform"
        }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-zinc-900 group">
          <MoveHorizontal className="w-5 h-5 text-zinc-900 group-hover:scale-110 transition-transform" />
        </div>
      </div>

      <div className="absolute top-4 right-4 bg-brand-accent/90 backdrop-blur-md text-zinc-900 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full z-20">
        After
      </div>
    </div>
  );
}
