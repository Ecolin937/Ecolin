import React from 'react';
import { Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: "Thomas M.",
    role: "Étudiant VIP+",
    text: "L'IA d'Ecolin a complètement changé ma façon d'apprendre l'espagnol. Les jeux de rôles sont bluffants !",
    rating: 5
  },
  {
    name: "Sophie L.",
    role: "Membre Premium",
    text: "J'adore les cours de 30 minutes, ça s'intègre parfaitement dans ma pause déjeuner. Les profs sont top.",
    rating: 5
  },
  {
    name: "Marc D.",
    role: "Apprenti Codeur",
    text: "J'étais bloqué en Python, le module 'Débogage' de l'IA m'a sauvé la vie. L'abonnement vaut largement son prix.",
    rating: 4
  }
];

export const TestimonialsSection: React.FC = () => {
  return (
    <div className="scroll-reveal animate-fade-in py-16 bg-gradient-to-br from-neutral-900 to-slate-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
         <div className="absolute top-10 right-10 w-64 h-64 bg-indigo-700 rounded-full blur-[80px]"></div>
         <div className="absolute bottom-10 left-10 w-64 h-64 bg-purple-700 rounded-full blur-[80px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-12">Ce que disent nos élèves</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((review, idx) => (
            <div key={idx} className="scroll-reveal animate-slide-up animate-delay-100 bg-neutral-800/50 backdrop-blur-md rounded-2xl p-8 border border-neutral-700/50 hover:bg-neutral-700/60 transition-colors">
              <Quote className="text-indigo-400 mb-4 opacity-50" size={32} />
              <p className="text-lg italic text-neutral-100 mb-6 font-light">"{review.text}"</p>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-neutral-50">{review.name}</h4>
                  <span className="text-xs text-indigo-300 font-medium uppercase tracking-wide">{review.role}</span>
                </div>
                <div className="bg-yellow-400/20 text-yellow-400 px-2 py-1 rounded-lg text-sm font-bold">
                  {review.rating}/5
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};