import { motion } from "motion/react";
import { MessageCircle, PhoneCall } from "lucide-react";
import { GYM_CONFIG } from "../data";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5 pointer-events-none select-none">
      
      {/* WhatsApp Floating Trigger */}
      <motion.a
        href={GYM_CONFIG.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto w-14 h-14 bg-emerald-500 hover:bg-emerald-600 rounded-none flex items-center justify-center text-white shadow-xl hover:scale-110 active:scale-95 transition-transform duration-200 relative group cursor-pointer border border-emerald-400/20"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        title="Chat on WhatsApp"
        id="floating-whatsapp-trigger"
      >
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-none bg-emerald-500/30 animate-ping pointer-events-none"></span>
        <MessageCircle className="h-7 w-7 fill-white text-emerald-500" />
        
        {/* Tooltip bubble */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-zinc-950 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono leading-none tracking-widest uppercase font-black py-2 px-3.5 rounded-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          WhatsApp Desk
        </span>
      </motion.a>

      {/* Call Floating Trigger */}
      <motion.a
        href={`tel:${GYM_CONFIG.phone}`}
        className="pointer-events-auto w-14 h-14 bg-brand-gold hover:bg-brand-gold-hover rounded-none flex items-center justify-center text-black shadow-xl hover:scale-110 active:scale-95 transition-transform duration-200 relative group cursor-pointer border border-brand-gold/25"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.2 }}
        title="Call Rohit Verma"
        id="floating-call-trigger"
      >
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-none bg-brand-gold/30 animate-ping pointer-events-none" style={{ animationDelay: '0.4s' }}></span>
        <PhoneCall className="h-6 w-6 stroke-[2.5]" />
        
        {/* Tooltip bubble */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-zinc-950 text-brand-gold border border-brand-gold/20 text-[10px] font-mono leading-none tracking-widest uppercase font-black py-2 px-3.5 rounded-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Call Trainer
        </span>
      </motion.a>

    </div>
  );
}
