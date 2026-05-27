import React, { useState } from 'react';

export default function DeploymentForm({ services, requestedServices, handleServiceToggle }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [customScope, setCustomScope] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setClientName('');
      setClientEmail('');
      setClientPhone('');
      setCustomScope('');
    }, 6000);
  };

  return (
    <section id="request-deployment" className="py-24 lg:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-16">
      <div className="grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-amber-600 font-black tracking-widest uppercase text-xs block mb-3">Deployment Hub</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0d0d11] leading-tight">Scope Your Guard Parameters.</h2>
            <p className="mt-6 text-slate-600 text-sm leading-relaxed">
              Check all physical tracks your project dictates. Our strategic operational dispatchers analyze your telemetry alongside our AI human diagnostics models to structure specialized personnel allocation patterns.
            </p>
          </div>
          
          <div id="contact" className="mt-10 lg:mt-0 space-y-3 border-t border-slate-200 pt-8 text-xs">
            <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start gap-4">
              <span className="text-lg mt-0.5">📍</span>
              <div>
                <h4 className="font-bold text-slate-900 uppercase tracking-wide text-[10px]">Headquarters Location</h4>
                <p className="font-medium text-slate-600 mt-0.5">Obuasi, Ceci's Hotel (Off Golf Club Road)</p>
                <p className="text-slate-400 text-[10px] mt-0.5">P.O. Box 546, Obuasi - Golf Club Road</p>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start gap-4">
              <span className="text-lg mt-0.5">📞</span>
              <div>
                <h4 className="font-bold text-slate-900 uppercase tracking-wide text-[10px]">Direct Hotlines</h4>
                <p className="font-mono font-bold text-amber-600 mt-0.5">059 224 4668</p>
                <p className="font-mono font-bold text-amber-600">055 423 4832</p>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-start gap-4">
              <span className="text-lg mt-0.5">✉️</span>
              <div>
                <h4 className="font-bold text-slate-900 uppercase tracking-wide text-[10px]">Command Email</h4>
                <p className="font-medium text-slate-600 mt-0.5">lionsecuritygh@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl shadow-sm border border-slate-200">
          {formSubmitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 animate-fadeIn">
              <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center text-xl mb-4 font-black">✓</div>
              <h3 className="text-lg font-black text-[#0d0d11] uppercase tracking-wider">Parameters Transmitted</h3>
              <p className="text-xs text-slate-500 mt-2 max-w-sm">Your defense scoping file is secured. An operational inspector will establish contact via your provided coordinates immediately.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">Full Name / Entity Name</label>
                  <input required type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="E.g., Kofi Mensah" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-amber-500 transition-all" />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">Endpoint Contact Number</label>
                  <input required type="tel" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} placeholder="E.g., 059 224 4668" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-amber-500 transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">Your Email Endpoint</label>
                <input required type="email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} placeholder="name@domain.com" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-amber-500 transition-all" />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">Select All Services Required (Toggle Enabled)</label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {services.map((svc) => {
                    const isSelected = requestedServices.includes(svc.id);
                    return (
                      <button
                        type="button"
                        key={svc.id}
                        onClick={() => handleServiceToggle(svc.id)}
                        className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between ${
                          isSelected ? 'bg-amber-500/5 border-amber-500 text-black' : 'bg-slate-50/50 border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{svc.icon}</span>
                          <span>{svc.title}</span>
                        </div>
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center text-[8px] font-bold ${
                          isSelected ? 'bg-amber-500 border-amber-500 text-black' : 'border-slate-300 bg-white text-transparent'
                        }`}>✓</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">Facility Parameters & Special Security Directives</label>
                <textarea required rows={4} value={customScope} onChange={(e) => setCustomScope(e.target.value)} placeholder="Provide information regarding location scale, hazard levels, or custom security details..." className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-amber-500 transition-all" />
              </div>

              <button type="submit" className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-black text-xs uppercase tracking-widest transition-all shadow-xl">
                Deploy Security Parameters File
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}