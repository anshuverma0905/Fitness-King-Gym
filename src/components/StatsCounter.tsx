import React, { useEffect, useState, useRef } from "react";
import { Users, TrendingUp, Award, Clock } from "lucide-react";
import { STATS } from "../data";

// Type map for dynamic bullet mapping
const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="h-6 w-6 text-brand-gold" />,
  TrendingUp: <TrendingUp className="h-6 w-6 text-brand-red" />,
  Award: <Award className="h-6 w-6 text-brand-gold" />,
  Clock: <Clock className="h-6 w-6 text-brand-red" />
};

function CountUp({ endVal, suffix }: { endVal: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    const duration = 1500; // 1.5s total countup duration

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const calculatedPercentage = Math.min(progress / duration, 1);
      
      // Beautiful easeOutQuad countup transition
      const easedProgress = calculatedPercentage * (2 - calculatedPercentage);
      setCount(Math.round(easedProgress * endVal));

      if (progress < duration) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [hasStarted, endVal]);

  return (
    <div ref={elementRef} className="text-4xl sm:text-5xl font-display font-black tracking-tight text-white">
      {count}
      <span className="text-brand-red">{suffix}</span>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <section className="bg-brand-dark border-y border-zinc-800 py-16 relative overflow-hidden">
      {/* Dynamic line vector element background */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,#e6394602_1px,transparent_1px),linear-gradient(-45deg,#d4af3702_1px,transparent_1px)] bg-[size:24px_24px] opacity-60"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="text-center space-y-3 flex flex-col items-center justify-center p-6 bg-[#0a0a0a] border border-zinc-800 relative group hover:border-brand-gold/50 transition-all duration-300"
            >
              {/* Overlay glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

              {/* Icon sphere */}
              <div className="p-3 bg-[#111111] border border-zinc-800 rounded-none group-hover:scale-110 transition-transform">
                {iconMap[stat.iconName] || <Users className="h-6 w-6" />}
              </div>

              {/* Number ticker */}
              <CountUp endVal={stat.value} suffix={stat.suffix} />

              {/* Label */}
              <p className="text-[10px] sm:text-xs font-mono font-black uppercase tracking-[0.2em] text-zinc-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
