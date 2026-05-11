import React from 'react';
import { Target, Zap, ShieldX, Sparkles } from 'lucide-react';

export const MethodologySection: React.FC = () => {
  return (
    <div className="scroll-reveal animate-fade-in py-32 bg-neutral-900 text-white overflow-hidden relative border-t border-neutral-800">
      
      {/* Decorative Backgrounds - CYBER GRID ADDED */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-700 rounded-full blur-[150px] opacity-10 translate-x-1/3 -translate-y-1/3 animate-float"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-red-700 rounded-full blur-[150px] opacity-5 -translate-x-1/3 translate-y-1/3 animate-float-delayed"></div>
      <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <div className="scroll-reveal animate-zoom-in animate-delay-100 inline-block p-5 rounded-full bg-red-900/30 mb-8 border border-red-800/30 shadow-[0_0_40px_rgba(220,38,38,0.4)] relative">
            <div className="absolute -inset-2 bg-red-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
            <ShieldX size={56} className="text-red-400 relative z-10" strokeWidth={1.5} />
        </div>
        
        <h2 className="scroll-reveal animate-slide-up animate-delay-200 text-5xl md:text-7xl font-black mb-8 uppercase tracking-tighter leading-none relative">
          Pas de Diplômes.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]">
            Juste du Résultat.
          </span>
          <Sparkles className="absolute top-0 right-1/4 text-yellow-400 animate-spin-slow w-12 h-12 opacity-50" />
        </h2>
        
        <p className="scroll-reveal animate-slide-up animate-delay-300 text-xl md:text-2xl text-neutral-300 max-w-4xl mx-auto mb-20 leading-relaxed font-light">
          Chez Ecolin, nous avons banni les titres académiques poussiéreux. 
          Nous croyons que la compétence se prouve sur le terrain, pas sur un bout de papier.
          <strong className="text-white font-bold ml-2 decorative-underline text-purple-400">Nos mentors sont des rebelles de l'éducation.</strong>
        </p>

        <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="scroll-reveal animate-slide-up animate-delay-400 group relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition-all hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] overflow-hidden">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-yellow-500/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform"><Zap size={100} /></div>
                
                <div className="w-16 h-16 bg-yellow-900/50 rounded-2xl flex items-center justify-center mb-6 text-yellow-400 border border-yellow-800/30 shadow-[0_0_15px_rgba(234,179,8,0.3)]">
                    <Zap size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-yellow-400 transition-colors">Vitesse Extrême</h3>
                <p className="text-neutral-300 leading-relaxed z-10 relative">On coupe le blabla théorique. On va droit au but avec des méthodes immersives et concrètes. Vous parlez dès le premier jour.</p>
            </div>
            
            <div className="scroll-reveal animate-slide-up animate-delay-500 group relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition-all hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] overflow-hidden">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-green-500/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform"><Target size={100} /></div>
                
                <div className="w-16 h-16 bg-green-900/50 rounded-2xl flex items-center justify-center mb-6 text-green-400 border border-green-800/30 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                    <Target size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-green-400 transition-colors">Objectifs Réels</h3>
                <p className="text-neutral-300 leading-relaxed z-10 relative">Vous ne voulez pas "étudier la grammaire", vous voulez "parler couramment" pour voyager ou travailler. C'est notre seule obsession.</p>
            </div>
            
            <div className="scroll-reveal animate-slide-up animate-delay-600 group relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition-all hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] overflow-hidden">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-red-500/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform"><ShieldX size={100} /></div>
                
                <div className="w-16 h-16 bg-red-900/50 rounded-2xl flex items-center justify-center mb-6 text-red-400 border border-red-800/30 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                    <ShieldX size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-red-400 transition-colors">Zéro Bureaucratie</h3>
                <p className="text-neutral-300 leading-relaxed z-10 relative">Pas d'examens inutiles. Pas de notes traumatisantes. Juste votre progression visible et votre confiance qui grandit.</p>
            </div>
        </div>
      </div>
    </div>
  );
};