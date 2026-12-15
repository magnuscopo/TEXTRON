import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/app/components/ui/utils";
import { GalleryImage } from "./fluid-gallery";

export function CubeCarousel({ images, className }: { images: GalleryImage[], className?: string }) {
  if (!images || images.length === 0) return null;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    /* Sizing Fix: Changed to a shorter height (h-[320px] md:h-[380px]) and set a max-width limit */
    <div className={cn("relative w-max max-w-full md:max-w-2xl mx-auto h-[320px] md:h-[380px] perspective-[1000px] flex items-center justify-center group", className)}>
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          initial={{ 
            rotateY: direction > 0 ? 90 : -90, 
            opacity: 0,
            z: -250
          }}
          animate={{ 
            rotateY: 0, 
            opacity: 1,
            z: 0 
          }}
          exit={{ 
            rotateY: direction > 0 ? -90 : 90, 
            opacity: 0,
            z: -250
          }}
          transition={{ 
            duration: 0.8,
            ease: "easeInOut"
          }}
          style={{ transformOrigin: "center center -250px" }}
          className="relative h-full flex flex-col items-center justify-center rounded-2xl overflow-hidden border border-[#E8EAED] shadow-xl shadow-black/10"
        >
          {/* Keep image cleanly fitted inside the new smaller frame */}
          <img
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
            className="h-full w-auto relative z-10 object-contain"
          />

          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#10243A]/90 to-transparent p-4 pt-10 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            {images[currentIndex].category && (
              <span className="font-[var(--font-mono)] text-[9px] tracking-[0.15em] text-[#FF6B35] uppercase bg-[#1A2A3A]/80 px-2 py-0.5 rounded inline-block mb-2">
                {images[currentIndex].category}
              </span>
            )}
            <p className="font-medium text-white text-sm md:text-base drop-shadow-md">
              {images[currentIndex].alt}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Scaled down the navigation buttons slightly to match the smaller layout */}
      <button
        onClick={prevSlide}
        className="absolute left-2 z-30 p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/20 text-white transition-all transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 shadow-md"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 z-30 p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/20 text-white transition-all transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 shadow-md"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
      
      <div className="absolute -bottom-6 left-0 right-0 flex justify-center gap-1.5 z-30">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
            className={cn(
              "w-1.5 h-1.5 rounded-full transition-all duration-300",
              currentIndex === idx ? "bg-[#FF6B35] w-4" : "bg-[#D1DEEA] hover:bg-[#A3B8CC]"
            )}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}