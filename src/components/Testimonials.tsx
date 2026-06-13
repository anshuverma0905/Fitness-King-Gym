import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden border-t border-zinc-805 border-zinc-800">
      {/* Visual neon circles */}
      <div className="absolute top-1/3 left-0 w-80 h-85 bg-brand-red/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10 w-full text-center font-sans">
        
        {/* Section Header */}
        <div className="space-y-4 mb-16">
          <span className="text-xs font-mono font-black uppercase tracking-[0.2em] text-brand-red bg-brand-red/5 border border-brand-red/30 py-1.5 px-4 rounded-none inline-block">
            SUCCESS STORIES
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white uppercase tracking-tighter italic leading-none">
            WHAT OUR GENERAL MEMBERS SAY
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base max-w-2xl mx-auto">
            Real residents of Ballia completing genuine health gains. See what keeps motivators dedicated to Fitness King.
          </p>
        </div>

        {/* Testimonials Carousel Box */}
        <div className="relative">
          {/* Giant Quote Icon background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 text-stroke text-8xl font-black opacity-[0.05] pointer-events-none">
            <Quote className="h-24 w-24 fill-white text-white rotate-180" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="bg-[#0e0e0e] border border-zinc-800 p-8 sm:p-12 rounded-none relative shadow-xl text-center space-y-6"
            >
              {/* Star review icons */}
              <div className="flex items-center justify-center gap-1.5 text-brand-gold animate-pulse">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(current.rating)
                        ? "fill-brand-gold text-brand-gold"
                        : "text-zinc-700 font-light"
                    }`}
                  />
                ))}
              </div>

              {/* Text quote body */}
              <blockquote className="text-lg sm:text-xl font-sans font-medium italic text-gray-100 leading-relaxed max-w-2xl mx-auto">
                "{current.text}"
              </blockquote>

              {/* Reviewer Meta profile */}
              <div className="flex flex-col items-center gap-3">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-16 h-16 rounded-none object-cover border border-brand-red/50 shadow-md"
                  referrerPolicy="no-referrer"
                />
                
                <div>
                  <h4 className="font-display font-black text-white text-base uppercase tracking-tight italic flex items-center justify-center gap-1.5">
                    {current.name}
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 fill-emerald-500/10" title="Verified Member" />
                  </h4>
                  <p className="text-xs text-brand-gold font-mono uppercase mt-0.5">
                    {current.role} • <span className="text-zinc-500 lowercase font-sans">{current.date}</span>
                  </p>
                </div>
              </div>

              {/* Program classification tag */}
              <div className="absolute top-4 right-6 uppercase text-[9px] font-mono font-black tracking-widest text-brand-red bg-brand-red/5 border border-brand-red/30 py-1 px-3 rounded-none">
                {current.type} Pass
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Carousel Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3.5 bg-brand-gray border border-zinc-800 hover:border-brand-red text-zinc-400 hover:text-white rounded-none transition-all cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => setActiveIndex(dotIdx)}
                  className={`h-1.5 transition-all cursor-pointer ${
                    dotIdx === activeIndex ? "w-6 bg-brand-red" : "w-2 bg-zinc-800"
                  }`}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3.5 bg-brand-gray border border-zinc-800 hover:border-brand-red text-zinc-400 hover:text-white rounded-none transition-all cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
