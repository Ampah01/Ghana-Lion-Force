import React from 'react';

export default function Services({ services, setSelectedService, triggerScrollAndSelect }) {
  return (
    <section id="services" className="bg-[#f8fafc] border-y border-slate-200/60 py-24 lg:py-36 relative z-10 scroll-mt-16 antialiased selection:bg-amber-500/20 selection:text-amber-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Unit */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="text-amber-600 font-black tracking-[0.25em] text-[10px] sm:text-xs uppercase block mb-3">
            Our Core Services
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] text-[#0d0d11] uppercase leading-tight">
            Comprehensive Security Architecture
          </h2>
          <p className="text-slate-500 mt-4 text-xs sm:text-sm font-medium leading-relaxed max-w-xl mx-auto">
            Select individual tactical targets below to review specific operational capabilities or instantly route parameters to your dynamic deployment profile.
          </p>
        </div>
        
        {/* Capability Deployment Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc) => (
            <div 
              key={svc.id} 
              className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-xl hover:border-amber-500/30 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                {/* Card Top Action Row */}
                <div className="flex justify-between items-start mb-6">
                  {/* Dynamic Tactical Icon Node Holder */}
                  <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-xl shadow-inner text-slate-800 transition-colors group-hover:bg-amber-500/5 group-hover:border-amber-500/20">
                    {svc.icon}
                  </div>
                  
                  {/* Inline Router Activation Trigger */}
                  <button 
                    onClick={() => triggerScrollAndSelect(svc.id)}
                    className="text-[9px] bg-slate-50 text-slate-500 border border-slate-100 hover:bg-amber-500 hover:text-black hover:border-amber-500 px-3 py-2 rounded-lg font-black transition-all uppercase tracking-wider focus:outline-none active:scale-[0.97]"
                  >
                    Select Service
                  </button>
                </div>
                
                {/* Content Structural Text */}
                <h3 className="text-base font-black text-[#0d0d11] mb-2.5 tracking-tight uppercase group-hover:text-amber-600 transition-colors duration-200">
                  {svc.title}
                </h3>
                
                <p className="text-slate-500 text-xs leading-relaxed mb-8 font-medium">
                  {svc.desc}
                </p>
              </div>
              
              {/* Core Framework Analytical Action */}
              <button 
                onClick={() => setSelectedService(svc)} 
                className="text-[10px] font-black uppercase text-slate-400 group-hover:text-[#0d0d11] inline-flex items-center gap-1.5 focus:outline-none tracking-[0.15em] mt-auto transition-colors duration-200 w-fit"
              >
                Analyze Framework 
                <svg 
                  className="w-3.5 h-3.5 transform transition-transform duration-300 ease-out group-hover:translate-x-1 text-slate-400 group-hover:text-amber-500" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor" 
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}