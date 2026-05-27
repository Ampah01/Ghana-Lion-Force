import React, { useState } from 'react';

export default function Faq() {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    { 
      q: "How quickly can a static security detail be deployed to our facility?", 
      a: "Depending on your specific regional location and structural threat parameters, static guard details can be fully mobilized, briefed on custom defensive protocols, and stationed on-site within 24 to 48 hours following situational risk analysis." 
    },
    { 
      q: "Are your guards trained to handle industrial or extraction site risks?", 
      a: "Yes. Our industrial protection teams undergo specialized operational training parameters focusing on technical asset locking, heavy equipment monitoring, strict safety control enforcement, and comprehensive perimeter breach prevention." 
    },
    { 
      q: "Do you provide specialized transit protection from Kotoka International Airport?", 
      a: "Absolutely. Our Close Protection Unit handles elite VIP arrival logistics. We provide fortified transport arrays, route reconnaissance diagnostics, and secure tactical escorts directly from the tarmac to any destination across Ghana." 
    },
    { 
      q: "What vetting protocols do your security personnel undergo before deployment?", 
      a: "Every operative is subjected to exhaustive background clearing, including multi-tier biometric criminal records vetting, psychological evaluations, and rigorous physical endurance stress testing. Continuous integrity audits are executed quarterly." 
    },
    { 
      q: "How do your mobile response units interface with local authorities?", 
      a: "Our centralized digital command room maintains un-interrupted communication telemetry with regional law enforcement channels. This ensures that any escalated emergency or localized tactical breach transitions seamlessly to national authorities with sub-second logging." 
    },
    { 
      q: "Can your security architectures be deployed for temporary short-term assignments?", 
      a: "Yes, our operational frameworks are completely scale-adaptive. We provide rapid-deployment contingency networks for short-term commercial projects, corporate gatherings, asset tracking loops, and high-visibility private events." 
    }
  ];

  return (
    <section id="faq" className="py-24 lg:py-36 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-16 antialiased selection:bg-amber-500/20 selection:text-amber-700">
      
      {/* Title Segment */}
      <div className="text-center mb-16 sm:mb-20">
        <span className="text-amber-600 font-black tracking-[0.25em] text-[10px] sm:text-xs uppercase block mb-3">
          Clearance Protocols
        </span>
        <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] text-[#0d0d11] uppercase">
          Frequently Answered Telemetry
        </h2>
      </div>

      {/* Accordion Core Array */}
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = activeFaq === index;
          return (
            <div 
              key={index} 
              className={`bg-white rounded-2xl border transition-all duration-300 ${
                isOpen 
                  ? 'border-amber-500/40 shadow-md shadow-amber-500/[0.02]' 
                  : 'border-slate-200/80 shadow-sm hover:border-slate-300'
              }`}
            >
              {/* Trigger Toggle Control */}
              <button 
                onClick={() => setActiveFaq(isOpen ? null : index)}
                className="w-full px-6 py-5 sm:py-6 text-left font-black text-sm sm:text-base text-[#0d0d11] flex justify-between items-center gap-4 focus:outline-none group"
                aria-expanded={isOpen}
              >
                <span className="tracking-tight transition-colors group-hover:text-amber-600">
                  {faq.q}
                </span>
                
                {/* Modern Geometric Toggle SVG Crosshair */}
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  isOpen ? 'bg-amber-500 text-black rotate-45' : 'bg-slate-50 text-slate-400 group-hover:text-amber-600 group-hover:bg-amber-500/10'
                }`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </button>

              {/* Advanced Ultra-Smooth Grid Dynamic Height Drawer */}
              <div className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}>
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                    <div className="pt-4 border-t border-slate-100/80 bg-gradient-to-b from-transparent to-slate-50/30 rounded-b-xl">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}