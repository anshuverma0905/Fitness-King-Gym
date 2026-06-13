import { motion } from "motion/react";
import { Users, Shield, PiggyBank, Smile, GraduationCap, Heart } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      id: "choose-1",
      icon: <GraduationCap className="h-6 w-6 text-brand-red" />,
      title: "Certified Coaches",
      text: "Our coaches are certified by premier fitness academies like K11 & Gold's Gym Institute, providing genuine training logic.",
    },
    {
      id: "choose-2",
      icon: <Shield className="h-6 w-6 text-brand-gold" />,
      title: "Biomechanics Gear",
      text: "Equipped with isolation plate-loaded systems, dual pulley cable systems, and heavy-duty squat frames for absolute safety.",
    },
    {
      id: "choose-3",
      icon: <PiggyBank className="h-6 w-6 text-brand-red" />,
      title: "Affordable Pricing",
      text: "Unbeatable local values scaling up to yearly memberships. Pay as low as ₹1,199 per month for heavy commercial setups.",
    },
    {
      id: "choose-4",
      icon: <Smile className="h-6 w-6 text-brand-gold" />,
      title: "Disciplined Space",
      text: "A highly safe, motivating, and strictly co-ed compliant fitness space suitable for female students, professionals, and veterans.",
    },
    {
      id: "choose-5",
      icon: <Users className="h-6 w-6 text-brand-red" />,
      title: "Bespoke Guidance",
      text: "Continuous postural corrections, progressive load spreadsheets, and customizable food diet plans adjusted to traditional Indian diets.",
    },
    {
      id: "choose-6",
      icon: <Heart className="h-6 w-6 text-brand-gold" />,
      title: "Supportive Vibe",
      text: "Connect with genuine, supportive fitness enthusiasts across Jalalpur who share tips, motivate lifts, and check progress.",
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-brand-dark relative overflow-hidden border-t border-zinc-800">
      {/* Decorative blur backdrop */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-brand-dark to-transparent"></div>
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-brand-gold/5 rounded-full blur-[100px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono font-black uppercase tracking-[0.2em] text-brand-gold py-1.5 px-4 bg-brand-gold/5 border border-brand-gold/30 rounded-none inline-block">
            UNRIVALED LOCAL QUALITY
          </span>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tighter leading-none italic">
            WHY FITNESS KING STANDS <br />
            <span className="text-brand-red">LEAGUES AHEAD</span>
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base">
            No cookie-cutter operations. We optimize every parameters of your experience—from heavy barbell materials to customized water refilling structures.
          </p>
        </div>

        {/* Features Bento/Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#0e0e0e] border border-zinc-800 p-8 rounded-none relative overflow-hidden group hover:border-brand-gold/40 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Dynamic corner absolute grid count */}
              <div className="absolute top-4 right-6 text-stroke text-4xl font-display font-black group-hover:scale-110 group-hover:text-brand-red/20 transition-all duration-300">
                0{idx + 1}
              </div>

              <div className="space-y-4 z-10">
                <div className="w-12 h-12 rounded-none bg-[#111111] border border-zinc-800 flex items-center justify-center group-hover:neon-glow-red group-hover:border-brand-red/40 transition-all">
                  {feat.icon}
                </div>
                
                <h3 className="font-display font-black text-lg text-white uppercase italic tracking-wide group-hover:text-brand-gold transition-colors">
                  {feat.title}
                </h3>
                
                <p className="text-gray-300 text-sm leading-relaxed font-sans">
                  {feat.text}
                </p>
              </div>

              {/* Card visual accent bar */}
              <div className="w-0 h-[2px] bg-brand-red group-hover:w-full transition-all duration-350 mt-6 absolute bottom-0 left-0"></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
