import React, { useState } from 'react';

export default function DeploymentForm({ services, requestedServices, handleServiceToggle }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [customScope, setCustomScope] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    // Map the selected service IDs to their actual human-readable names for the email payload
    const selectedServiceNames = services
      .filter(svc => requestedServices.includes(svc.id))
      .map(svc => svc.title);

    const payload = {
      name: clientName,
      phone: clientPhone,
      email: clientEmail,
      services: selectedServiceNames,
      scope: customScope
    };

    try {
      // Swap out '/api/deployments' with your real backend endpoint or your serverless handler webhook
      const response = await fetch('/api/deployments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('Transmission failure. Command room un-reachable.');

      setFormSubmitted(true);
      setClientName('');
      setClientEmail('');
      setClientPhone('');
      setCustomScope('');
    } catch (error) {
      setSubmitError(error.message || 'Network anomaly detected.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="request-deployment" className="py-24 lg:py-36 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-16 antialiased selection:bg-amber-500/20 text-slate-800">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Informational Sidebar */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
          <div>
            <span className="text-amber-600 font-black tracking-[0.25em] text-[10px] sm:text-xs uppercase block mb-3">
              Deployment Hub
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] text-[#0d0d11] uppercase leading-[1.1]">
              Scope Your Guard Parameters.
            </h2>
            <p className="mt-6 text-slate-500 text-xs sm:text-sm font-medium leading-relaxed max-w-md">
              Check all physical paths your operation mandates. Our dispatchers evaluate your coordinates alongside customized tactical frameworks to structure specialized personnel allocations.
            </p>
          </div>
          
          {/* Tactical Command Vector Cards */}
          <div id="contact" className="space-y-3 border-t border-slate-200/80 pt-8 text-[11px] font-medium text-slate-500">
            
            {/* HQ */}
            <div className="p-4 rounded-xl bg-white border border-slate-200/60 flex items-start gap-4 shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 flex-shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-black text-slate-900 uppercase tracking-wider text-[10px]">Headquarters Terminal</h4>
                <p className="mt-1 text-slate-600">Obuasi, Ceci's Hotel Building (Off Golf Club Road)</p>
                <p className="text-slate-400 text-[10px] mt-0.5">P.O. Box 546, Obuasi, Ghana</p>
              </div>
            </div>

            {/* Comms */}
            <div className="p-4 rounded-xl bg-white border border-slate-200/60 flex items-start gap-4 shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 flex-shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h4 className="font-black text-slate-900 uppercase tracking-wider text-[10px]">Direct Encryption Hotlines</h4>
                <p className="font-mono font-bold text-amber-600 mt-1">059 224 4668</p>
                <p className="font-mono font-bold text-amber-600">055 423 4832</p>
              </div>
            </div>

            {/* Email Contact */}
            <div className="p-4 rounded-xl bg-white border border-slate-200/60 flex items-start gap-4 shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 flex-shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h4 className="font-black text-slate-900 uppercase tracking-wider text-[10px]">Command Email Node</h4>
                <p className="mt-1 font-semibold text-slate-600">lionsecuritygh@gmail.com</p>
              </div>
            </div>

          </div>
        </div>
        
        {/* Right Input Form Grid Card */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl shadow-sm border border-slate-200/80 relative">
          
          {formSubmitted ? (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center py-16 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center text-xl mb-5 font-black shadow-inner">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-sm font-black text-[#0d0d11] uppercase tracking-widest">Parameters Transmitted</h3>
              <p className="text-xs text-slate-400 mt-2.5 max-w-xs font-medium leading-relaxed">
                Your tactical scoping profile is safely locked. An operational inspector will establish communication via your logs immediately.
              </p>
              <button 
                onClick={() => setFormSubmitted(false)} 
                className="mt-6 text-[10px] font-black uppercase text-amber-600 hover:text-amber-700 tracking-wider focus:outline-none"
              >
                File Another Protocol
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-2">Full Name / Entity Profile</label>
                  <input required type="text" value={clientName} disabled={isSubmitting} onChange={(e) => setClientName(e.target.value)} placeholder="Kofi Mensah" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-amber-500 transition-all font-medium disabled:opacity-50" />
                </div>
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-2">Endpoint Contact Number</label>
                  <input required type="tel" value={clientPhone} disabled={isSubmitting} onChange={(e) => setClientPhone(e.target.value)} placeholder="059 224 4668" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-amber-500 transition-all font-mono font-bold disabled:opacity-50" />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-2">Your Email Endpoint</label>
                <input required type="email" value={clientEmail} disabled={isSubmitting} onChange={(e) => setClientEmail(e.target.value)} placeholder="name@domain.com" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-amber-500 transition-all font-medium disabled:opacity-50" />
              </div>

              <div>
                <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-2">Select All Services Required (Toggle Arrays)</label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {services.map((svc) => {
                    const isSelected = requestedServices.includes(svc.id);
                    return (
                      <button
                        type="button"
                        key={svc.id}
                        disabled={isSubmitting}
                        onClick={() => handleServiceToggle(svc.id)}
                        className={`p-3.5 rounded-xl border text-left text-xs font-black transition-all flex items-center justify-between uppercase tracking-wider group disabled:opacity-50 ${
                          isSelected ? 'bg-amber-500/5 border-amber-500 text-black' : 'bg-slate-50/30 border-slate-200/80 text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-lg grayscale-0 group-hover:scale-110 transition-transform">{svc.icon}</span>
                          <span className="text-[11px] font-bold tracking-tight text-slate-700 group-hover:text-black">{svc.title}</span>
                        </div>
                        <div className={`w-4 h-4 rounded-lg border flex items-center justify-center text-[9px] font-black transition-all ${
                          isSelected ? 'bg-amber-500 border-amber-500 text-black scale-100' : 'border-slate-200 bg-white text-transparent scale-95'
                        }`}>
                          ✓
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-2">Facility Parameters & Special Security Directives</label>
                <textarea required rows={4} value={customScope} disabled={isSubmitting} onChange={(e) => setCustomScope(e.target.value)} placeholder="Provide specifications regarding structural scale, risk variables, asset locations, or custom timing windows..." className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-amber-500 transition-all font-medium leading-relaxed disabled:opacity-50" />
              </div>

              {submitError && (
                <p className="text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50/50 border border-rose-100 p-3 rounded-xl text-center">
                  {submitError}
                </p>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:bg-slate-100 disabled:text-slate-400 text-black font-black text-xs uppercase tracking-widest transition-all shadow-xl active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Encrypting Parameters...
                  </>
                ) : 'Deploy Security Parameters File'}
              </button>
            </form>
          )}
        </div>
        
      </div>
    </section>
  );
}