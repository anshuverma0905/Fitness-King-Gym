import React from "react";
import { Dumbbell, Phone, MapPin, Mail, Clock, ShieldCheck } from "lucide-react";
import { GYM_CONFIG } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToId = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socialLinks = [
    { label: "Instagram", url: "#", icon: "📸" },
    { label: "Facebook", url: "#", icon: "👥" },
    { label: "YouTube", url: "#", icon: "🎥" }
  ];

  return (
    <footer id="footer-main" className="bg-black border-t border-zinc-800 text-gray-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Logo Name block (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <a href="#home" className="flex items-center gap-2 group w-max">
              <div className="bg-brand-red p-2 rounded-none group-hover:bg-brand-gold transition-colors duration-300">
                <Dumbbell className="h-6 w-6 text-black stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xl tracking-tight text-white uppercase italic group-hover:text-brand-red transition-colors duration-300">
                  FITNESS KING
                </span>
                <span className="text-[10px] uppercase tracking-widest font-mono text-brand-gold font-bold">
                  JALALPUR, BALLIA
                </span>
              </div>
            </a>
            
            <p className="text-zinc-500 text-xs sm:text-sm font-sans leading-relaxed">
              Serving premium custom workouts, gold standard mechanical barbell infrastructure, and clinical nutrition frameworks. Transform your physical body safely under Certified Indian Fitness Mentors.
            </p>

            {/* Social media bubbles */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((sc) => (
                <a
                  key={sc.label}
                  href={sc.url}
                  className="w-10 h-10 rounded-none bg-brand-gray border border-zinc-800 hover:border-brand-red text-base flex items-center justify-center transition-all hover:bg-zinc-800"
                  title={sc.label}
                >
                  {sc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-black text-base text-white uppercase tracking-tight italic">QUICK DIRECTORY</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex flex-col gap-2 font-sans font-medium text-xs uppercase tracking-wider">
                <a href="#home" onClick={(e) => handleScrollToId(e, "home")} className="hover:text-white transition-colors">Home</a>
                <a href="#about" onClick={(e) => handleScrollToId(e, "about")} className="hover:text-white transition-colors">About Gym</a>
                <a href="#why-choose-us" onClick={(e) => handleScrollToId(e, "why-choose-us")} className="hover:text-white transition-colors">Why Choose Us</a>
                <a href="#services" onClick={(e) => handleScrollToId(e, "services")} className="hover:text-white transition-colors">Services Info</a>
              </div>
              <div className="flex flex-col gap-2 font-sans font-medium text-xs uppercase tracking-wider">
                <a href="#memberships" onClick={(e) => handleScrollToId(e, "memberships")} className="hover:text-white transition-colors">Membership Fees</a>
                <a href="#gallery" onClick={(e) => handleScrollToId(e, "gallery")} className="hover:text-white transition-colors">Recent Gallery</a>
                <a href="#coaches" onClick={(e) => handleScrollToId(e, "coaches")} className="hover:text-white transition-colors">Coaches Crew</a>
                <a href="#contact" onClick={(e) => handleScrollToId(e, "contact")} className="hover:text-white transition-colors">Contact Desk</a>
              </div>
            </div>
          </div>

          {/* Info Details (4 cols) */}
          <div className="md:col-span-4 space-y-4 text-sm font-sans">
            <h4 className="font-display font-black text-base text-white uppercase tracking-tight italic">VISITOR DESK</h4>
            
            <div className="space-y-3.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-red flex-shrink-0 mt-0.5" />
                <span className="text-zinc-400 text-xs sm:text-sm leading-snug font-medium">
                  {GYM_CONFIG.location}
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-brand-gold flex-shrink-0 mt-0.5" />
                <a href={`tel:${GYM_CONFIG.phone}`} className="text-white hover:underline font-bold">
                  {GYM_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-zinc-500">
                <Clock className="h-4 w-4 text-zinc-650 flex-shrink-0 mt-0.5" />
                <span className="font-mono uppercase tracking-wider">Open Daily: 5:00 AM – 11:00 PM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Subfooter */}
        <div className="mt-16 pt-8 border-t border-zinc-850 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-1">
            <ShieldCheck className="h-4 w-4 text-brand-gold" />
            <span>© {currentYear} FITNESS KING GYM. All Rights-Reserved.</span>
          </div>
          <div>
            <span>Jalalpur, Ballia, Uttar Pradesh, India - 277001</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
