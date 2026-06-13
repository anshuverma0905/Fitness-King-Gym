import { useState } from "react";
import { Dumbbell, Flame, FlameKindling, HeartPulse, UserCheck, Salad, ChevronDown, Check, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES } from "../data";

interface ServicesProps {
  onOpenInquiry: (initialProgram?: string) => void;
}

export default function Services({ onOpenInquiry }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<string>("muscle-building");

  // Helper to map string to Lucide React icons
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "Dumbbell":
        return <Dumbbell className="h-6 w-6" />;
      case "Flame":
        return <Flame className="h-6 w-6" />;
      case "FlameKindling":
        return <FlameKindling className="h-6 w-6" />;
      case "HeartPulse":
        return <HeartPulse className="h-6 w-6" />;
      case "UserCheck":
        return <UserCheck className="h-6 w-6" />;
      case "Salad":
        return <Salad className="h-6 w-6" />;
      default:
        return <Dumbbell className="h-6 w-6" />;
    }
  };

  const activeServiceData = SERVICES.find((s) => s.id === activeTab) || SERVICES[0];

  return (
    <section id="services" className="py-24 bg-brand-dark relative z-10 overflow-hidden border-t border-zinc-800">
      {/* Glow shapes */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-brand-red/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono font-black uppercase tracking-[0.2em] text-brand-red bg-brand-red/5 border border-brand-red/30 py-1.5 px-4 rounded-none inline-block">
            EXPLORE PROGRAMS
          </span>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tighter leading-none italic">
            OUR SPECIALIZED SERVICES
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base">
            Whether you want to build massive shoulders, reduce visceral body parameters, or request premium diet chart revisions.
          </p>
        </div>

        {/* Services Showcase - Combined Tabs / Details layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Tabs Selector list (4 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3 w-full">
            {SERVICES.map((serv) => {
              const tabActive = activeTab === serv.id;
              return (
                <button
                  key={serv.id}
                  onClick={() => setActiveTab(serv.id)}
                  className={`w-full flex items-center justify-between p-5 rounded-none text-left border transition-all duration-300 relative overflow-hidden group ${
                    tabActive
                      ? "bg-[#0a0a0a] border-brand-red text-white neon-glow-red"
                      : "bg-brand-gray/30 border-zinc-800/50 text-gray-400 hover:bg-[#0e0e0e] hover:text-white hover:border-zinc-700"
                  }`}
                  id={`srv-tab-${serv.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-none transition-all ${
                        tabActive ? "bg-brand-red text-white" : "bg-zinc-900 text-gray-500 group-hover:text-brand-gold"
                      }`}
                    >
                      {renderIcon(serv.iconName)}
                    </div>
                    <span className="font-display font-black text-sm sm:text-base tracking-wide uppercase italic">
                      {serv.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 text-gray-500 group-hover:text-white transition-all -rotate-90 lg:block hidden ${
                      tabActive ? "text-brand-red" : ""
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Expanded Tab details Card (7 cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeServiceData.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-[#0e0e0e] border border-zinc-800 p-8 sm:p-10 rounded-none relative overflow-hidden flex flex-col justify-between min-h-[460px]"
              >
                {/* Visual grid watermark in card background */}
                <div className="absolute right-0 bottom-0 text-stroke text-7xl font-display font-black text-white/5 opacity-5 pointer-events-none select-none uppercase">
                  ACTIVE
                </div>

                <div className="space-y-6">
                  {/* Icon + Title */}
                  <div className="flex items-center gap-4 border-b border-zinc-800 pb-5">
                    <div className="p-4 bg-brand-red/5 border border-brand-red/30 text-brand-red rounded-none">
                      {renderIcon(activeServiceData.iconName)}
                    </div>
                    <div>
                      <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tighter italic">
                        {activeServiceData.title}
                      </h3>
                      <p className="text-xs font-mono text-brand-gold uppercase tracking-wider mt-1">
                        Professional King Program
                      </p>
                    </div>
                  </div>

                  {/* Core Description text */}
                  <p className="text-gray-350 text-sm sm:text-base leading-relaxed font-sans">
                    {activeServiceData.description}
                  </p>

                  {/* Benefit items checklists */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs uppercase font-mono tracking-widest text-brand-gold font-bold">
                      WHAT YOU WILL SECURE
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {activeServiceData.benefits.map((benefit, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2.5">
                          <div className="bg-brand-red/10 p-1 rounded-none text-brand-red mt-0.5">
                            <Check className="h-3 w-3 stroke-[3]" />
                          </div>
                          <span className="text-sm text-gray-200 font-sans font-medium">
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card CTA button */}
                <div className="pt-8 mt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs text-gray-500 font-mono">
                    *Taught daily by Certified Head Coaches.
                  </p>
                  <button
                    onClick={() => onOpenInquiry(activeServiceData.id)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-transparent hover:text-brand-red border-2 border-brand-red text-white font-black px-6 py-3.5 rounded-none text-xs uppercase tracking-wider transition-all duration-350"
                  >
                    Register In This Class
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
