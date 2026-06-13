import { motion } from "motion/react";
import { Star, ShieldAlert, Award, Dumbbell } from "lucide-react";
import { TRAINERS } from "../data";

export default function TrainerSection() {
  return (
    <section id="coaches" className="py-24 bg-brand-dark relative overflow-hidden border-t border-zinc-800">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-mono font-black uppercase tracking-[0.2em] text-brand-gold bg-brand-gold/5 border border-brand-gold/30 rounded-none inline-block py-1.5 px-4">
            MEET THE ELITES
          </span>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tighter leading-none italic">
            CERTIFIED COACHES & INSTRUCTORS
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base">
            Train under professionals certified by premier international bodies. No unscientific training, pure factual programming tailored for individual biomechanics.
          </p>
        </div>

        {/* Coaches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRAINERS.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-[#0e0e0e] border border-zinc-800 rounded-none overflow-hidden group hover:border-brand-gold/40 transition-all duration-300 flex flex-col justify-between"
              id={`coach-${trainer.id}`}
            >
              {/* Trainer Image Frame */}
              <div className="aspect-[4/3] w-full overflow-hidden relative border-b border-zinc-800">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Accent glow or tag over image */}
                <div className="absolute top-4 left-4 bg-brand-dark/95 border border-zinc-800 py-1 px-3 rounded-none flex items-center gap-1.5 text-xs font-mono font-bold text-brand-gold uppercase">
                  <Star className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" />
                  {trainer.rating.toFixed(1)} Rating
                </div>

                {/* Corner role tag over image bottom right */}
                <div className="absolute bottom-4 right-4 bg-brand-red text-white py-1 px-3 rounded-none text-[10px] font-black uppercase tracking-widest leading-none">
                  {trainer.role.split(" & ")[0]}
                </div>
              </div>

              {/* Bio & Details */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display font-black text-xl text-white uppercase italic group-hover:text-brand-gold transition-colors">
                      {trainer.name}
                    </h3>
                    <p className="text-xs text-gray-400 font-mono italic">{trainer.experience}</p>
                  </div>

                  {/* Certifications lists */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-gold flex items-center gap-1.5 animate-pulse">
                      <Award className="h-3.5 w-3.5 text-brand-gold" />
                      CERTIFICATIONS
                    </h4>
                    <ul className="space-y-1.5 list-none pl-0">
                      {trainer.certifications.map((cert, cIdx) => (
                        <li key={cIdx} className="text-xs text-gray-300 font-sans leading-tight flex items-start gap-1.5">
                          <span className="text-brand-red text-base leading-none">•</span>
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Specialty Pill tags */}
                <div className="space-y-2 pt-4 border-t border-zinc-805 border-zinc-850 border-zinc-800">
                  <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
                    <Dumbbell className="h-3.5 w-3.5 text-zinc-500" />
                    SPECIALTIES
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {trainer.specialty.map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] font-sans font-extrabold uppercase bg-zinc-900 text-gray-300 py-1 px-2.5 rounded-none border border-zinc-800"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
