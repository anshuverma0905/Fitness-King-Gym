import { motion } from "motion/react";
import { Check, Star, Sparkles, AlertCircle } from "lucide-react";
import { MEMBERSHIP_PLANS } from "../data";

interface MembershipPlansProps {
  onSelectPlan: (planId: string) => void;
}

export default function MembershipPlans({ onSelectPlan }: MembershipPlansProps) {
  return (
    <section id="memberships" className="py-24 bg-brand-dark/95 relative overflow-hidden border-t border-zinc-800">
      {/* Background decoration elements */}
      <div className="absolute top-0 left-1/4 w-[350px] h-[350px] bg-brand-red/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-brand-gold/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-mono font-black uppercase tracking-[0.2em] text-brand-gold bg-brand-gold/5 border border-brand-gold/30 py-1.5 px-4 rounded-none inline-block">
            SELECT MEMBERSHIP
          </span>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tighter leading-none italic">
            AFFORDABLE & TRANSPARENT PRICING
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base">
            No hidden setup fees. Pick the optimal commitment level for your fitness journey. We accept cash, online UPI, and cards.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const isTargetHighlight = plan.isPopular;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`rounded-none relative p-8 flex flex-col justify-between transition-all duration-300 border ${
                  isTargetHighlight
                    ? "bg-[#0e0e0e] border-brand-red scale-102 shadow-xl md:-translate-y-4 neon-glow-red"
                    : "bg-brand-gray/30 border-zinc-800 hover:border-zinc-700 hover:bg-[#0e0e0e] hover:scale-101"
                }`}
              >
                {/* Popular Highlight Badge */}
                {isTargetHighlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-red text-white py-1.5 px-4 rounded-none text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                    <Sparkles className="h-3 w-3 fill-white text-white" />
                    BEST VALUE
                  </div>
                )}

                {/* Card Top Information */}
                <div>
                  <div className="mb-6 space-y-2">
                    <h3 className="font-display font-black text-xl text-white uppercase tracking-tight italic">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-1 font-sans">{plan.tagline}</p>
                  </div>

                  {/* Price tags */}
                  <div className="mb-6 border-b border-zinc-800 pb-6 flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-display font-black text-white">
                      {plan.price}
                    </span>
                    <span className="text-xs text-zinc-500 font-mono lowercase">
                      / {plan.period}
                    </span>
                    {plan.originalPrice && (
                      <span className="text-xs line-through text-gray-500 font-sans ml-1">
                        {plan.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* Features listing check */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5">
                        <div className="bg-brand-red/10 p-0.5 rounded-none text-brand-red mt-0.5 animate-pulse">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </div>
                        <span className="text-sm text-gray-350 font-sans leading-tight">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA membership button */}
                <button
                  onClick={() => onSelectPlan(plan.id)}
                  className={`w-full py-4.5 rounded-none text-xs uppercase tracking-widest font-black transition-all duration-350 cursor-pointer ${
                    isTargetHighlight
                      ? "bg-brand-red hover:bg-transparent hover:text-brand-red border border-brand-red text-white"
                      : "bg-[#111111] hover:bg-zinc-800 text-gray-200 border border-zinc-800"
                  }`}
                >
                  {plan.ctaText}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* GST/Taxes Friendly note */}
        <div className="mt-12 text-center flex items-center justify-center gap-2 text-xs text-gray-500 font-mono font-bold uppercase tracking-wider">
          <AlertCircle className="h-4 w-4 text-brand-gold" />
          <span>Note: All prices are flat. No hidden extra taxes or platform fees. Includes free secure locker storage.</span>
        </div>

      </div>
    </section>
  );
}
