import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Faq from './components/Faq';
import DeploymentForm from './components/DeploymentForm';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [legalModal, setLegalModal] = useState(null);
  const [requestedServices, setRequestedServices] = useState(['corp-sec']); 

  useEffect(() => {
    document.title = "Ghana Lion Force Security Ltd — Elite Protection, Tailored for You";
  }, []);

  const services = [
    { id: 'corp-sec', title: 'Corporate Office Security', desc: 'Professional access control and static guarding tailored for corporate offices and facilities.', icon: '🏢', longDesc: 'Our corporate security infrastructure provides elite access monitoring, receptionist-integrated security presence, systemic asset protection, and regular diagnostic threat assessments designed to maintain flawless business continuity.' },
    { id: 'res-sec', title: 'Residential Security', desc: 'Dependable protection for homes and residential estates ensuring total peace of mind.', icon: '🏠', longDesc: 'Deploying highly disciplined residential guards to protect properties, manage perimeter control gates, conduct night-watch patrols, and coordinate instant mobile alerts for families and estates.' },
    { id: 'comm-sec', title: 'Commercial Property Security', desc: 'Comprehensive assets guarding for retail hubs, businesses, and commercial spaces.', icon: '🛍️', longDesc: 'Mitigating risks for active retail and business complexes through strategic asset monitoring, crowd flow oversight, loss prevention frameworks, and high-visibility property patrols.' },
    { id: 'ind-sec', title: 'Industrial Security', desc: 'Heavy-duty security deployments for factories, warehouses, and complex industrial hubs.', icon: '🏭', longDesc: 'Custom-designed operational strategies optimized for high-risk industrial operations, material tracking checkpoints, strict perimeter integrity, and zero-tolerance safety compliance enforcement.' },
    { id: 'evt-sec', title: 'Event Security', desc: 'Vigilant, streamlined crowd control and safety architecture for events of any size.', icon: '🎫', longDesc: 'Comprehensive safety systems for national ceremonies, commercial gatherings, and private events. Includes detailed entrance screening, hazard containment routing, and immediate conflict resolution.' },
    { id: 'vip-sec', title: 'VIP & Executive Protection', desc: 'Elite close-protection details for individuals requiring high-tier specialized safety.', icon: '🛡️', longDesc: 'Unobtrusive yet ultra-vigilant close-quarter security details managed by our top-tier personnel, trained for rapid extraction coordination, route reconnaissance, and individual vulnerability management.' },
    { id: 'mob-sec', title: 'Mobile Security Response', desc: 'Rapid deployment unit ready to counter security breaches with strategic timing.', icon: '🚨', longDesc: '24/7 tracked tactical response vehicles on call to counter localized alarms. Equipped to coordinate rapidly with regional law enforcement for instantaneous asset restoration.' },
    { id: 'inst-sec', title: 'Institutional Security', desc: 'Reliable structural protection for schools, healthcare systems, and public institutions.', icon: '🏫', longDesc: 'Creating structured environments within educational and healthcare campuses through dedicated entry management, student/patient protection protocols, and tailored campus emergency blueprints.' },
  ];

  const handleServiceToggle = (id) => {
    if (requestedServices.includes(id)) {
      if (requestedServices.length > 1) {
        setRequestedServices(requestedServices.filter(item => item !== id));
      }
    } else {
      setRequestedServices([...requestedServices, id]);
    }
  };

  const triggerScrollAndSelect = (id) => {
    setRequestedServices([id]);
    setSelectedService(null);
    const element = document.getElementById('request-deployment');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#1a1a1e] font-sans selection:bg-amber-500/20 selection:text-amber-600">
      {/* Background Structural Matrix Grid Layout */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      
      {/* Core Operational Sections */}
      <Navbar />
      <Hero />
      <About />
      <Services services={services} setSelectedService={setSelectedService} triggerScrollAndSelect={triggerScrollAndSelect} />
      <WhyChooseUs />
      <Faq />
      <DeploymentForm services={services} requestedServices={requestedServices} handleServiceToggle={handleServiceToggle} />
      <Footer setLegalModal={setLegalModal} />

      {/* Service Blueprint Modal Details */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0d0d11]/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-slate-200 shadow-2xl relative animate-scaleUp">
            <button onClick={() => setSelectedService(null)} className="absolute top-6 right-6 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs cursor-pointer">✕</button>
            <div className="text-3xl mb-3">{selectedService.icon}</div>
            <h3 className="text-xl font-black text-[#0d0d11] tracking-tight uppercase">{selectedService.title}</h3>
            <p className="mt-4 text-slate-600 leading-relaxed text-xs sm:text-sm font-medium">{selectedService.longDesc}</p>
            <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end gap-2 text-xs font-black uppercase tracking-wider">
              <button onClick={() => setSelectedService(null)} className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 cursor-pointer">Dismiss</button>
              <button onClick={() => triggerScrollAndSelect(selectedService.id)} className="bg-amber-500 hover:bg-amber-600 text-black px-5 py-2.5 rounded-xl font-black shadow-md cursor-pointer transition-colors">Inject Service</button>
            </div>
          </div>
        </div>
      )}

      {/* Legal & Terms Dialog Overlay */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0d0d11]/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full border border-slate-200 shadow-2xl relative animate-scaleUp">
            <button onClick={() => setLegalModal(null)} className="absolute top-6 right-6 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs cursor-pointer">✕</button>
            <h3 className="text-lg font-black text-[#0d0d11] tracking-tight uppercase tracking-wider">
              {legalModal === 'privacy' ? 'Data Privacy Protocol' : 'Operational Terms of Execution'}
            </h3>
            <div className="mt-4 text-xs text-slate-500 space-y-3 leading-relaxed font-medium">
              <p className="font-black text-slate-800">Operational Integrity Statement — 2026</p>
              <p>All client metrics, architectural property data, and geographical telemetry supplied to Ghana Lion Force Security Ltd are classified under high-level corporate nondisclosure parameters.</p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button onClick={() => setLegalModal(null)} className="bg-[#0d0d11] hover:bg-black text-white px-5 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-colors cursor-pointer">Acknowledge Directive</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}