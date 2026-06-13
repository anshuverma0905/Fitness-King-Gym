import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle, Smartphone, User, Mail, Calendar, Ticket, ArrowRight, MessageSquareCode } from "lucide-react";
import { SERVICES, MEMBERSHIP_PLANS, GYM_CONFIG } from "../data";
import { GymInquiry } from "../types";

interface InquiryFormProps {
  selectedPlanId?: string;
  selectedProgramId?: string;
  onClearSelections?: () => void;
}

export default function InquiryForm({ selectedPlanId = "", selectedProgramId = "", onClearSelections }: InquiryFormProps) {
  // Fields state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState("");
  const [plan, setPlan] = useState("");
  const [message, setMessage] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedPass, setSubmittedPass] = useState<GymInquiry | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<GymInquiry[]>([]);

  // Synchronize incoming selections from parent triggers (e.g. clicking membership packages or services classes)
  useEffect(() => {
    if (selectedPlanId) {
      const planObj = MEMBERSHIP_PLANS.find(p => p.id === selectedPlanId);
      if (planObj) setPlan(planObj.name);
    }
  }, [selectedPlanId]);

  useEffect(() => {
    if (selectedProgramId) {
      const servObj = SERVICES.find(s => s.id === selectedProgramId);
      if (servObj) setProgram(servObj.title);
    }
  }, [selectedProgramId]);

  // Load submissions from localStorage for user verification
  useEffect(() => {
    const loaded = localStorage.getItem("fitness_king_inquiries");
    if (loaded) {
      try {
        setRecentInquiries(JSON.parse(loaded));
      } catch (err) {
        console.error("Local inquiries parsing failure", err);
      }
    } else {
      // Seed prefilled inquiries for social proof
      const dummyInquiries: GymInquiry[] = [
        {
          id: "seed-1",
          name: "Rishi Kant Jha",
          phone: "+91 91234 XXXX",
          program: "Muscle Building Programs",
          plan: "Ultimate Quarterly (3 Months)",
          message: "Looking for heavy gain coaching details.",
          submittedAt: "Today, 8:40 AM",
          status: "Confirmed"
        },
        {
          id: "seed-2",
          name: "Suman Kumari",
          phone: "+91 88765 XXXX",
          program: "Weight Loss Training",
          plan: "1-Day Free Trial",
          message: "Wanting weight loss program updates",
          submittedAt: "Yesterday, 3:15 PM",
          status: "Contacted"
        }
      ];
      localStorage.setItem("fitness_king_inquiries", JSON.stringify(dummyInquiries));
      setRecentInquiries(dummyInquiries);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert("Please provide at least Name and Phone number.");
      return;
    }

    // Basic Indian phone validation
    const cleanPhone = phone.replace(/[^0-9]/g, "");
    if (cleanPhone.length < 10) {
      alert("Please provide a valid 10-digit mobile number.");
      return;
    }

    setIsSubmitting(true);

    const chosenPlanLabel = plan || "1-Day Free Trial";
    const chosenProgramLabel = program || "General Gym Workout";

    const newInquiry: GymInquiry = {
      id: `inq-${Date.now()}`,
      name: name.trim(),
      phone: `+91 ${phone.slice(-10)}`,
      email: email.trim() || undefined,
      program: chosenProgramLabel,
      plan: chosenPlanLabel,
      message: message.trim() || undefined,
      submittedAt: "Just now",
      status: "Confirmed" // Auto-confirmed on local submission
    };

    // Save and delay of 1s to feel high-tech
    setTimeout(() => {
      const updatedList = [newInquiry, ...recentInquiries.filter(i => !i.id.startsWith("seed"))];
      setRecentInquiries(updatedList);
      localStorage.setItem("fitness_king_inquiries", JSON.stringify(updatedList));
      
      setSubmittedPass(newInquiry);
      setIsSubmitting(false);

      // Reset form fields
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      if (onClearSelections) onClearSelections();
    }, 1200);
  };

  const handleShareOnWhatsApp = (item: GymInquiry) => {
    const textMessage = `Hi Fitness King Gym, I just registered an online pass!\n\nName: ${item.name}\nPhone: ${item.phone}\nProgram: ${item.program}\nPlan: ${item.plan}\nApproved Status: Confirmed`;
    const encoded = encodeURIComponent(textMessage);
    window.open(`https://wa.me/919473737528?text=${encoded}`, "_blank");
  };

  return (
    <div id="trial-inquiry-form" className="space-y-8 scroll-mt-24">
      {/* Title */}
      <div className="border-b border-zinc-850 pb-5">
        <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight italic flex items-center gap-2">
          <Ticket className="h-6 w-6 text-brand-red animate-pulse" />
          CLAIM YOUR MEMBERSHIP PASS
        </h3>
        <p className="text-zinc-400 text-xs mt-1">
          Complete the registration to secure your trial session slot.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!submittedPass ? (
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-4 font-sans"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Name Input */}
            <div className="space-y-1 text-left">
              <label htmlFor="inq-name" className="text-[10px] font-mono tracking-widest uppercase text-brand-gold font-bold block">
                Your Full Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <User className="h-4 w-4" />
                </div>
                <input
                  id="inq-name"
                  type="text"
                  required
                  placeholder="e.g. Amit Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#050505] border border-zinc-800 focus:border-brand-red text-white pl-10 pr-4 py-3 rounded-none text-sm focus:outline-none transition-colors font-sans"
                />
              </div>
            </div>

            {/* Mobile Contact Input */}
            <div className="space-y-1 text-left">
              <label htmlFor="inq-phone" className="text-[10px] font-mono tracking-widest uppercase text-brand-gold font-bold block">
                Mobile Number *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500 font-mono text-xs">
                  +91
                </div>
                <input
                  id="inq-phone"
                  type="tel"
                  required
                  placeholder="e.g. 94737 37528"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#050505] border border-zinc-800 focus:border-brand-red text-white pl-12 pr-4 py-3 rounded-none text-sm focus:outline-none transition-colors font-sans font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Program Selector */}
              <div className="space-y-1 text-left">
                <label htmlFor="inq-program" className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 font-bold block">
                  Select Program Preference
                </label>
                <select
                  id="inq-program"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="w-full bg-[#050505] border border-zinc-800 focus:border-brand-red text-white px-3.5 py-3 rounded-none text-sm focus:outline-none transition-colors font-sans cursor-pointer"
                >
                  <option value="">-- General Gym Area --</option>
                  {SERVICES.map(s => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>

              {/* Plans tier option */}
              <div className="space-y-1 text-left">
                <label htmlFor="inq-plan" className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 font-bold block">
                  Select Package Tier
                </label>
                <select
                  id="inq-plan"
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="w-full bg-[#050505] border border-zinc-800 focus:border-brand-red text-white px-3.5 py-3 rounded-none text-sm focus:outline-none transition-colors font-sans cursor-pointer"
                >
                  <option value="">1-Day Free Trial Pass</option>
                  {MEMBERSHIP_PLANS.map(p => (
                    <option key={p.id} value={p.name}>{p.name} ({p.period})</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message Area */}
            <div className="space-y-1 text-left">
              <label htmlFor="inq-message" className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 font-bold block">
                Any Query / Health Goals (Optional)
              </label>
              <textarea
                id="inq-message"
                rows={2}
                placeholder="Write physical aims, medical history, or timing queries here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#050505] border border-zinc-800 focus:border-brand-red text-white p-3.5 rounded-none text-sm focus:outline-none transition-colors font-sans resize-none"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-none text-xs uppercase tracking-widest font-black transition-all duration-350 flex items-center justify-center gap-2 cursor-pointer outline-none border-2 ${
                isSubmitting
                  ? "bg-zinc-900 border-zinc-800 text-zinc-500 cursor-not-allowed"
                  : "bg-brand-red hover:bg-transparent hover:text-brand-red border-brand-red text-white"
              }`}
            >
              {isSubmitting ? (
                <span>processing receipt...</span>
              ) : (
                <>
                  <span>CONFIRM MY INQUIRY PASS</span>
                  <Send className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            className="text-center p-6 bg-emerald-950/10 border border-emerald-800/35 rounded-none space-y-4"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
          >
            <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500 text-emerald-500 rounded-none flex items-center justify-center mx-auto mb-2">
              <CheckCircle className="h-6 w-6" />
            </div>

            <div className="space-y-1">
              <h4 className="text-white font-display font-black text-lg uppercase tracking-tight italic">
                ENTRY PASS GENERATED SUCCESSFULLY!
              </h4>
              <p className="text-zinc-400 text-xs">
                Your Slot has been saved locally.
              </p>
            </div>

            {/* Voucher receipt */}
            <div className="bg-black border border-zinc-850 p-4 rounded-none text-left space-y-2.5 max-w-sm mx-auto shadow-inner select-all relative">
              {/* Receipt borders */}
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-brand-red"></div>
              
              <div className="border-b border-zinc-900 pb-1.5 flex justify-between">
                <span className="text-[10px] font-mono text-zinc-500 uppercase">PASS ID</span>
                <span className="text-[10px] font-mono text-brand-gold uppercase">{submittedPass.id}</span>
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-xs">
                <span className="text-zinc-500 uppercase font-mono text-[9px]">MEMBER:</span>
                <span className="text-white font-sans font-bold text-right">{submittedPass.name}</span>

                <span className="text-zinc-500 uppercase font-mono text-[9px]">PROGRAM:</span>
                <span className="text-white font-sans text-right line-clamp-1">{submittedPass.program}</span>

                <span className="text-zinc-500 uppercase font-mono text-[9px]">PLAN:</span>
                <span className="text-brand-gold font-sans font-semibold text-right">{submittedPass.plan}</span>

                <span className="text-zinc-500 uppercase font-mono text-[9px]">STATUS:</span>
                <span className="text-emerald-400 font-mono text-right font-bold uppercase">{submittedPass.status}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 max-w-sm mx-auto pt-4">
              {/* WhatsApp direct linkage */}
              <button
                onClick={() => handleShareOnWhatsApp(submittedPass)}
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-transparent hover:text-emerald-500 border-2 border-transparent hover:border-emerald-500 text-white font-black py-3 px-5 rounded-none text-xs uppercase tracking-wider transition-all duration-300"
              >
                <MessageSquareCode className="h-4 w-4" />
                Notify Desk via WhatsApp
              </button>

              <button
                onClick={() => setSubmittedPass(null)}
                className="text-xs text-zinc-500 hover:text-white underline cursor-pointer"
              >
                Make Another Inquiry Pass
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Social proof registry dashboard (Inquiries List) */}
      <div className="border-t border-zinc-800 pt-6 space-y-4 font-sans">
        <h4 className="text-[10px] font-mono font-black uppercase tracking-[0.15em] text-[#94a3b8]">
          RECENT PASS REGISTRATIONS
        </h4>

        <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-1">
          {recentInquiries.map((inq) => (
            <div
              key={inq.id}
              className="bg-black border border-zinc-900/60 p-3 rounded-none flex items-center justify-between text-xs hover:border-zinc-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-none bg-zinc-900 border border-zinc-800 flex items-center justify-center font-mono text-brand-red font-extrabold text-[10px]">
                  {inq.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="text-left space-y-0.5">
                  <div className="flex items-center gap-1.5 font-sans">
                    <span className="text-white font-bold">{inq.name}</span>
                    <span className="text-[10px] text-zinc-500 font-mono italic">{inq.phone}</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 line-clamp-1 font-sans">{inq.program} • <strong className="text-brand-gold">{inq.plan}</strong></p>
                </div>
              </div>

              <div className="text-right flex flex-col items-end gap-1">
                <span className="text-[9px] font-mono text-zinc-500">{inq.submittedAt}</span>
                <span className={`text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded-none ${
                  inq.status === 'Confirmed' ? 'text-emerald-500 bg-emerald-500/10 border border-emerald-500/20' : 'text-amber-500 bg-amber-500/10 border border-amber-500/20'
                }`}>
                  {inq.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
