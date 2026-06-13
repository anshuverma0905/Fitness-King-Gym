import { useState } from "react";
import { HelpCircle, ChevronDown, Award } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Services from "./components/Services";
import StatsCounter from "./components/StatsCounter";
import MembershipPlans from "./components/MembershipPlans";
import GymGallery from "./components/GymGallery";
import TrainerSection from "./components/TrainerSection";
import Testimonials from "./components/Testimonials";
import MapAndContact from "./components/MapAndContact";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import { FAQS } from "./data";

export default function App() {
  const [selectedPlanId, setSelectedPlanId] = useState<string>("");
  const [selectedProgramId, setSelectedProgramId] = useState<string>("");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0); // Default open first FAQ

  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectPlan = (planId: string) => {
    setSelectedPlanId(planId);
    setSelectedProgramId(""); // Reset program if selecting plan
    handleScrollToContact();
  };

  const handleSelectProgram = (programId: string) => {
    setSelectedProgramId(programId);
    setSelectedPlanId(""); // Reset plan if selecting program
    handleScrollToContact();
  };

  const handleOpenInquiryGeneral = () => {
    setSelectedPlanId("");
    setSelectedProgramId("");
    handleScrollToContact();
  };

  const handleClearSelections = () => {
    setSelectedPlanId("");
    setSelectedProgramId("");
  };

  return (
    <div className="bg-brand-dark min-h-screen text-gray-100 overflow-x-hidden selection:bg-brand-red selection:text-white relative">
      {/* Glow overlays */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-brand-red/5 rounded-full blur-[160px] pointer-events-none z-0"></div>

      {/* 1. Header Navigation */}
      <Navbar onOpenInquiry={handleOpenInquiryGeneral} />

      {/* 2. Hero Banner */}
      <Hero onOpenInquiry={handleSelectPlan} />

      {/* 3. About Section */}
      <About />

      {/* 4. Why Choose Us (Bento Specs) */}
      <WhyChooseUs />

      {/* 5. Services and Classes */}
      <Services onOpenInquiry={handleSelectProgram} />

      {/* 6. Live statistics layout */}
      <StatsCounter />

      {/* 7. Membership tiers pricing */}
      <MembershipPlans onSelectPlan={handleSelectPlan} />

      {/* 8. Portfolio Gym Gallery */}
      <GymGallery />

      {/* 9. Expert profiles crew */}
      <TrainerSection />

      {/* 10. Star Reviews Testimonials */}
      <Testimonials />

      {/* Elegant Local FAQ Section */}
      <section id="faq" className="py-24 bg-brand-dark relative overflow-hidden border-t border-zinc-900 z-10">
        <div className="max-w-4xl mx-auto px-4 relative z-10 w-full text-center">
          
          {/* Header */}
          <div className="space-y-4 mb-16">
            <span className="text-xs font-mono font-extrabold uppercase tracking-widest text-brand-gold bg-brand-gold/10 border border-brand-gold/20 rounded-full inline-block py-1 px-3">
              COMMON QUESTIONS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white uppercase tracking-tight">
              FREQUENTLY ASKED FAQS
            </h2>
            <p className="text-gray-400 font-sans text-sm sm:text-base max-w-xl mx-auto">
              Got double mind thoughts before committing? Explore our detailed answers regarding batches, facilities, and ladies comfort.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4 max-w-3xl mx-auto text-left" id="faq-accordion-group">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className={`border border-zinc-900 rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen ? "bg-brand-gray/50 border-brand-gold/25" : "bg-brand-gray/20 hover:border-zinc-800"
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left selection:bg-transparent"
                    id={`faq-btn-${idx}`}
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-gray-100 uppercase tracking-wide">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-brand-gold transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`transition-all duration-350 overflow-hidden ${
                      isOpen ? "max-h-[250px] border-t border-zinc-90 w-full pb-6 px-6 pt-4" : "max-h-0"
                    }`}
                  >
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans font-light">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 11. Cohesive Map, Address Landmarks & Interactive Inquiry Form */}
      <MapAndContact
        selectedPlanId={selectedPlanId}
        selectedProgramId={selectedProgramId}
        onClearSelections={handleClearSelections}
      />

      {/* 12. Footer */}
      <Footer />

      {/* 13. Call and WhatsApp Floating Triggers */}
      <FloatingButtons />
    </div>
  );
}
