import { motion } from "motion/react";
import { Star, Flame, Award, Phone } from "lucide-react";
import { GYM_CONFIG } from "../data";

interface HeroProps {
  onOpenInquiry: (initialPlan?: string) => void;
}

export default function Hero({ onOpenInquiry }: HeroProps) {
  // Use the actual generated image path
  const heroBg = "/src/assets/images/hero_bg_1781366846248.jpg";

  return (
    <section
      id="home"
      className="relative min-h-[96vh] flex items-center justify-center bg-black overflow-hidden pt-20"
    >
      {/* Background Image overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Fitness King Gym Interior Backdrop"
          className="w-full h-full object-cover object-center opacity-45 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to black-out the top and bottom/sides */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-black/80 to-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-transparent to-black/90"></div>
        
        {/* Red & Gold Neon Ambient Background Blurs */}
        <div className="absolute top-1/4 left-1/4 w-[120px] sm:w-[250px] h-[120px] sm:h-[250px] bg-brand-red/10 rounded-full blur-[80px] sm:blur-[140px] pointer-events-none"></div>
        <div className="absolute bottom-1/3 right-1/4 w-[150px] sm:w-[300px] h-[150px] sm:h-[300px] bg-brand-gold/10 rounded-full blur-[90px] sm:blur-[160px] pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-16 text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy Column */}
          <div className="lg:col-span-8 flex flex-col justify-center space-y-6">
            
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex self-center lg:self-start items-center gap-2 bg-brand-gray/90 border border-brand-red/30 px-3.5 py-1.5 rounded-full backdrop-blur-sm shadow-md"
            >
              <div className="flex items-center gap-0.5 text-brand-gold" aria-label="Rating: 4.5 Stars">
                <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
                <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
                <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
                <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
                <Star className="h-4 w-4 fill-brand-gold/50 text-brand-gold" />
              </div>
              <span className="text-xs uppercase tracking-wider font-mono font-bold text-gray-200">
                {GYM_CONFIG.rating} Stars Reviews in Ballia
              </span>
            </motion.div>

            {/* Giant Premium Headline */}
            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0)" }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-display font-black text-5xl sm:text-7xl lg:text-8xl tracking-tighter leading-[0.85] text-white uppercase italic"
              >
                TRANSFORM <br />
                YOUR <span className="text-brand-red">BODY</span>
              </motion.h1>
              <p className="text-[#d4af37] text-xs font-black tracking-[0.3em] uppercase mt-1">
                PREMIUM HEALTH CLUB • BALLIA
              </p>
            </div>

            {/* Premium Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-sans text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed border-l-4 border-brand-red pl-4"
            >
              Ballia's trusted destination for elite strength, fat loss & muscle building. Expert guidance with imported fitness gear on Rajdhani Road.
            </motion.p>

            {/* Meta context locations */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-gray-400 font-mono tracking-widest uppercase font-bold"
            >
              <span className="flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-brand-red" />
                Rajdhani Road, Jalalpur
              </span>
              <span className="hidden sm:inline text-gray-700">|</span>
              <span className="flex items-center gap-1.5">
                <Award className="h-4 w-4 text-brand-gold" />
                Near Kalyan Jewellers
              </span>
            </motion.div>

            {/* CTA Container */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3"
            >
              {/* Join Now */}
              <button
                onClick={() => onOpenInquiry("quarterly")}
                className="w-full sm:w-auto bg-brand-red hover:bg-transparent hover:text-brand-red border-2 border-brand-red text-white px-8 py-4 rounded-none font-black uppercase tracking-wider text-sm transition-all duration-350 shadow-lg cursor-pointer"
                id="hero-cta-join"
              >
                Join Now
              </button>

              {/* Free Trial */}
              <button
                onClick={() => onOpenInquiry("monthly")}
                className="w-full sm:w-auto bg-transparent border-2 border-brand-gold hover:bg-brand-gold hover:text-black text-brand-gold px-8 py-3.5 rounded-none font-black uppercase tracking-wider text-sm transition-all duration-350 cursor-pointer"
                id="hero-cta-trial"
              >
                Free Trial
              </button>

              {/* Call Now */}
              <a
                href={`tel:${GYM_CONFIG.phone}`}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-gray border border-gray-800 hover:border-gray-600 text-white px-8 py-4 rounded-none text-sm font-black uppercase tracking-wider transition-all duration-300 hover:bg-zinc-800"
                id="hero-cta-call"
              >
                <Phone className="h-4 w-4 text-brand-gold" />
                Call Specialist
              </a>
            </motion.div>
          </div>

          {/* Glowing Side Panel - Interactive Stats Box */}
          <div className="lg:col-span-4 hidden lg:flex flex-col gap-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-brand-gray/90 border border-gray-800 p-8 rounded-2xl relative overflow-hidden backdrop-blur-md"
            >
              {/* Decorative Corner Glows */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-brand-gold/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-brand-red/10 rounded-full blur-xl"></div>

              <div className="space-y-6">
                <div className="border-b border-gray-800 pb-4">
                  <h3 className="font-display font-black text-xl text-white uppercase tracking-wider">
                    GYM TIMINGS
                  </h3>
                  <p className="text-xs font-mono text-brand-gold mt-1">
                    {GYM_CONFIG.timings}
                  </p>
                </div>

                <div className="space-y-4 text-left">
                  <div className="flex items-start gap-3">
                    <div className="bg-brand-red/10 p-2 rounded-lg text-brand-red mt-0.5">
                      <Flame className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase">Co-Ed Gym Center</h4>
                      <p className="text-xs text-gray-400">Safe and disciplined environment for girls & boys.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-brand-gold/10 p-2 rounded-lg text-brand-gold mt-0.5">
                      <Star className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase">Premium Locker Rooms</h4>
                      <p className="text-xs text-gray-400">Secure locks, clean water dispensers, changing rooms.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-black/50 border border-zinc-800 p-4 rounded-xl text-center space-y-1">
                  <span className="text-2xl font-display font-extrabold text-brand-red">₹1,199 / mo</span>
                  <p className="text-[10px] text-gray-500 font-mono">STARTS AT A COST LESS THAN ANY TEA BREAK</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
