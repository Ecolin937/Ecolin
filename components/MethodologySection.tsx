import React from 'react';
import { Target, Zap, ShieldX } from 'lucide-react';

export const MethodologySection: React.FC = () => {
  return (
    <div className="py-20 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[128px] opacity-20 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600 rounded-full blur-[128px] opacity-10 -translate-x-1/2 translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <div className="inline-block p-4 rounded-full bg-red-500/10 mb-6 border border-red-500/30">
            <ShieldX size={48} className="text-red-500" />
        </div>
        
        <h2 className="text-4xl md:text-5xl font-black mb-8 uppercase tracking-tight">
          Pas de Diplômes.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
            Juste du Résultat.
          </span>
        </h2>
        
        <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-16 leading-relaxed">
          Chez Ecolin, nous avons banni les titres académiques poussiéreux. 
          Nous croyons que la compétence se prouve sur le terrain, pas sur un bout de papier.
          Nos mentors sont recrutés pour leur capacité à transmettre, à inspirer et à faire progresser.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
                <Zap size={32} className="text-yellow-400 mb-4 mx-auto" />
                <h3 className="text-xl font-bold mb-3">Vitesse d'apprentissage</h3>
                <p className="text-slate-400 text-sm">On coupe le blabla théorique. On va droit au but avec des méthodes immersives et concrètes.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
                <Target size={32} className="text-green-400 mb-4 mx-auto" />
                <h3 className="text-xl font-bold mb-3">Objectifs Réels</h3>
                <p className="text-slate-400 text-sm">Vous ne voulez pas "étudier la grammaire", vous voulez "parler couramment". C'est notre seule obsession.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
                <ShieldX size={32} className="text-red-400 mb-4 mx-auto" />
                <h3 className="text-xl font-bold mb-3">Zéro Bureaucratie</h3>
                <p className="text-slate-400 text-sm">Pas d'examens inutiles. Pas de notes. Juste votre progression visible jour après jour.</p>
            </div>
        </div>
      </div>
    </div>
  );
};