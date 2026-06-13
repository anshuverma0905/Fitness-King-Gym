import { motion } from "motion/react";
import { Sparkles, Trophy, Lightbulb, HeartHandshake } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <Trophy className="h-6 w-6 text-brand-gold" />,
      title: "Our Mission",
      desc: "To deliver international-grade strength machines, clean workout surroundings, and science-backed training protocols to physical achievers in Jalalpur and Ballia.",
      gradient: "from-brand-gold/10 to-transparent"
    },
    {
      icon: <Lightbulb className="h-6 w-6 text-brand-red" />,
      title: "Our Vision",
      desc: "To eliminate obsolete, unsafe bro-science. We aim to construct a highly supportive, goal-driven fitness brotherhood and sisterhood across Ballia, Uttar Pradesh.",
      gradient: "from-brand-red/10 to-transparent"
    },
    {
      icon: <HeartHandshake className="h-6 w-6 text-brand-gold" />,
      title: "Our Philosophy",
      desc: "Consistent progress over temporary perfection. Daily incremental sets, customized nutrition macros, and adequate recovery parameters lead to lifelong physical glory.",
      gradient: "from-brand-gold/15 to-transparent"
    }
  ];

  return (
    <section id="about" className="py-24 bg-brand-dark relative overflow-hidden border-t border-zinc-800">
      {/* Background Accent Graphics */}
      <div className="absolute top-10 right-0 w-[400px] h-[400px] bg-gradient-to-l from-brand-red/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Text / Info Panel */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-brand-red/5 border border-brand-red/40 px-4 py-1.5 rounded-none">
              <Sparkles className="h-4 w-4 text-brand-red animate-pulse" />
              <span className="text-xs uppercase tracking-[0.2em] font-mono font-black text-brand-red">
                WHO WE ARE
              </span>
            </div>

            <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tighter leading-none italic">
              A NEW STANDARD OF <br />
              <span className="text-brand-gold">ELITE PHYSICAL TRAINING</span>
            </h2>

            <p className="text-gray-300 leading-relaxed font-sans text-base">
              Founded and mentored by seasoned competitive trainers, <strong className="text-white font-black">FITNESS KING GYM</strong> was born out of a core necessity: to bring high-quality state-of-the-art strength and bodybuilding standards directly to <strong className="text-brand-gold font-bold">Jalalpur, Ballia</strong>. We do not just lease out machines; we sculpt complete individuals.
            </p>

            <p className="text-gray-400 font-sans text-sm">
              Whether your ultimate objective consists of vaporizing stubborn visceral fat, developing dense athletic muscles, optimizing heavy compound lifts, or recovering mobility under professional guidance, you’ve discovered the absolute local mecca of development in Uttar Pradesh.
            </p>

            {/* Quick Signature */}
            <div className="pt-4 border-t border-zinc-800 flex items-center gap-4">
              <div className="h-12 w-12 rounded-none bg-brand-gray border border-zinc-800 flex items-center justify-center font-display font-black text-brand-red text-base italic">
                FKG
              </div>
              <div>
                <p className="text-white font-black text-sm uppercase tracking-wide">FITNESS KING COACH TEAM</p>
                <p className="text-xs text-brand-gold font-mono font-bold tracking-wider uppercase">Expert Bodybuilders & Certified Strength Coaches</p>
              </div>
            </div>
          </div>

          {/* Right Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-6">
            {cards.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`bg-gradient-to-r ${card.gradient} bg-[#0e0e0e] border border-zinc-805 border-zinc-800 p-8 rounded-none relative overflow-hidden group hover:border-brand-gold/40 transition-all duration-300`}
              >
                {/* Visual marker inside the card */}
                <div className="absolute right-0 top-0 w-24 h-24 bg-white/2 opacity-[0.02] rounded-full translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-300"></div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-dark border border-zinc-800 rounded-none group-hover:neon-glow-red transition-all">
                    {card.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-xl text-white uppercase italic group-hover:text-brand-gold transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed font-sans">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
