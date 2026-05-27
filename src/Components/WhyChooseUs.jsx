import React from 'react';

export default function WhyChooseUs() {
    const strengths = [
        { title: 'Highly Trained Personnel', desc: 'Guards rigorously vetted and instructed in advanced tactical response and elite disciplinary standards.' },
        { title: 'Rapid Response Coordination', desc: 'Dedicated mobile infrastructure optimized to dispatch tactical units to your location within minutes.' },
        { title: 'Proactive Presence', desc: 'Preventative deterrent strategies designed to identify, neutralize, and clear threats before they emerge.' },
        { title: 'Professional Standards', desc: 'Absolute compliance with national regulatory guardrails and exceptional service delivery integrity.' },
    ];

    return (
        <section id="why-us" className="py-24 lg:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-16">
            <div className="text-center max-w-3xl mx-auto mb-20">
                <span className="text-amber-600 font-black tracking-widest uppercase text-xs block mb-3">Strategic Advantage</span>
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0d0d11]">Why Choose Ghana Lion Force</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {strengths.map((str, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-amber-500/30 transition-colors">
                        <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center text-xs font-black shadow-sm mb-4">✓</div>
                        <h3 className="font-bold text-base text-[#0d0d11] tracking-tight">{str.title}</h3>
                        <p className="text-slate-500 text-xs mt-2 leading-relaxed">{str.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}