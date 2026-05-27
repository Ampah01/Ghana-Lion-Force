import React from 'react';

export default function AiWidget({ isAiOpen, setIsAiOpen, aiSpeech, isAiAnalysing, queryAiHumanAdvisor }) {
  if (!isAiOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[400px] bg-[#0d0d11] text-white rounded-3xl border border-amber-500/30 shadow-2xl overflow-hidden animate-scaleUp">
      <div className="bg-gradient-to-r from-[#14141a] to-black p-4 border-b border-white/5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-xl border border-amber-500/40">
            👤
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#0d0d11]" />
          </div>
          <div>
            <h5 className="text-xs font-black tracking-wide uppercase text-white">Officer Leon</h5>
            <p className="text-[9px] font-bold text-amber-400 uppercase tracking-widest">AI Humanoid System</p>
          </div>
        </div>
        <button onClick={() => setIsAiOpen(false)} className="text-slate-400 hover:text-white text-sm font-bold bg-white/5 w-7 h-7 rounded-full flex items-center justify-center">✕</button>
      </div>

      <div className="p-5 space-y-4">
        <div className="bg-black/50 border border-white/5 p-4 rounded-xl min-h-[120px] flex items-start">
          <p className={`text-xs text-slate-300 leading-relaxed ${isAiAnalysing ? 'animate-pulse text-amber-400' : ''}`}>
            "{aiSpeech}"
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-[9px] font-black uppercase tracking-wider text-slate-500">Ask the AI Human advisor:</p>
          <button onClick={() => queryAiHumanAdvisor('mine')} className="w-full text-left bg-white/5 hover:bg-amber-500/10 hover:border-amber-500/50 border border-white/5 p-2.5 rounded-xl text-[11px] font-semibold text-slate-200 transition-colors block">
            ⚡ Optimize industrial mining defenses
          </button>
          <button onClick={() => queryAiHumanAdvisor('vip')} className="w-full text-left bg-white/5 hover:bg-amber-500/10 hover:border-amber-500/50 border border-white/5 p-2.5 rounded-xl text-[11px] font-semibold text-slate-200 transition-colors block">
            ⭐ Protect an executive or VIP movement
          </button>
          <button onClick={() => queryAiHumanAdvisor('home')} className="w-full text-left bg-white/5 hover:bg-amber-500/10 hover:border-amber-500/50 border border-white/5 p-2.5 rounded-xl text-[11px] font-semibold text-slate-200 transition-colors block">
            🏡 Deploy standard estate shield protocols
          </button>
        </div>
      </div>
      
      <div className="p-4 bg-black/40 border-t border-white/5 text-center">
        <a 
          href="#request-deployment" 
          onClick={() => setIsAiOpen(false)} 
          className="inline-block w-full bg-amber-500 hover:bg-amber-600 text-black text-[11px] uppercase font-black tracking-wider py-2.5 rounded-xl transition-all"
        >
          Inject Configurations Into Request Form
        </a>
      </div>
    </div>
  );
}