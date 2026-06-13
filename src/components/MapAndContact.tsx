import { Phone, MapPin, Mail, Clock, MessageSquare } from "lucide-react";
import { GYM_CONFIG } from "../data";
import InquiryForm from "./InquiryForm";

interface MapAndContactProps {
  selectedPlanId?: string;
  selectedProgramId?: string;
  onClearSelections?: () => void;
}

export default function MapAndContact({ selectedPlanId = "", selectedProgramId = "", onClearSelections }: MapAndContactProps) {
  // Google Map Embed - Centered around Near Kalyan Jewellers, Jalalpur Road, Ballia, UP
  // Using a robust, clean embed query setup for high reliability
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3584.6644265005825!2d84.1504938760927!3d25.761011176214346!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3992518eabe18cbd%3A0xe5a3637e75cfca10!2sKalyan%20Jewellers!5e0!3m2!1sen!2sin!4v1781367000000!5m2!1sen!2sin";

  return (
    <section id="contact" className="py-24 bg-brand-dark border-t border-zinc-805 border-zinc-800 relative overflow-hidden">
      {/* Background Accent Blurs */}
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-brand-red/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-mono font-black uppercase tracking-[0.2em] text-brand-red bg-brand-red/5 border border-brand-red/30 py-1.5 px-4 rounded-none inline-block">
            GET IN TOUCH
          </span>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tighter leading-none italic">
            LOCATION & MEMBERSHIP DESK
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base">
            Reach Coach Rohit Verma directly or come check our infrastructure during open platform hours.
          </p>
        </div>

        {/* Cohesive Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" id="touch-layout-bento">
          
          {/* Left Column: Contact Parameters + Google Map (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 h-full">
            
            {/* Core Info Cards */}
            <div className="bg-[#0e0e0e] border border-zinc-800 p-8 rounded-none space-y-6">
              
              {/* Timing */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-dark border border-zinc-800 rounded-none text-brand-gold">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">TIMINGS & AVAILABILITY</h4>
                  <p className="text-white text-base font-sans font-bold mt-1">{GYM_CONFIG.timings}</p>
                  <p className="text-xs text-zinc-500 font-sans mt-0.5">Note: Cardio batch spaces might differ slightly on national holidays.</p>
                </div>
              </div>

              {/* Physical Location */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-dark border border-zinc-800 rounded-none text-brand-red">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">OUR ADDRESS</h4>
                  <p className="text-white text-sm sm:text-base font-sans font-bold mt-1 leading-snug">{GYM_CONFIG.location}</p>
                  <p className="text-xs text-zinc-500 font-sans mt-0.5">Landmark: Main Rajdhani Road, adjacent to Kalyan Jewellers & the Bharat Petroleum Pump.</p>
                </div>
              </div>

              {/* Secure Call */}
              <div className="flex flex-col sm:flex-row gap-4 pt-3 border-t border-zinc-800">
                <a
                  href={`tel:${GYM_CONFIG.phone}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-transparent hover:text-brand-red border-2 border-brand-red text-white py-3.5 px-6 rounded-none font-black uppercase text-xs tracking-wider transition-all duration-300"
                >
                  <Phone className="h-4 w-4" />
                  Call Now: {GYM_CONFIG.phoneDisplay}
                </a>

                <a
                  href={GYM_CONFIG.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-transparent hover:text-emerald-500 border-2 border-transparent hover:border-emerald-500 text-white py-3.5 px-6 rounded-none font-black uppercase text-xs tracking-wider transition-all duration-300"
                >
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp Direct
                </a>
              </div>

            </div>

            {/* Google Map Embedded Screen */}
            <div className="bg-[#0e0e0e] border border-zinc-800 rounded-none p-3 h-[280px] sm:h-[350px] relative overflow-hidden group">
              <iframe
                title="Google Map pinpointing Fitness King Gym, Jalalpur Ballia"
                src={mapEmbedUrl}
                className="w-full h-full rounded-none border-0 opacity-85 group-hover:opacity-100 transition-opacity"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

          {/* Right Column: Dynamic Inquiry Form Card (6 cols) */}
          <div className="lg:col-span-6 bg-[#0e0e0e] p-8 sm:p-10 border border-zinc-800 rounded-none flex flex-col justify-between">
            <InquiryForm
              selectedPlanId={selectedPlanId}
              selectedProgramId={selectedProgramId}
              onClearSelections={onClearSelections}
            />
          </div>

        </div>

      </div>
    </section>
  );
}
