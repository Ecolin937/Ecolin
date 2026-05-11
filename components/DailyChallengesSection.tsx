

import React, { useState } from 'react';
import { Trophy, Flame, CheckCircle2, Circle, Target, Star, Award, Zap, Loader2 } from 'lucide-react';

const INITIAL_QUESTS = [
  { id: 1, title: "Maître du temps", desc: "Réserver un cours de 30 min", xp: 50, completed: false },
  { id: 2, title: "Explorateur IA", desc: "Utiliser 3 outils de la Toolbox", xp: 30, completed: false },
  { id: 3, title: "Curiosité", desc: "Lire un fait culturel", xp: 20, completed: false }
];

export const DailyChallengesSection: React.FC = () => {
  const [quests, setQuests] = useState(INITIAL_QUESTS);
  const [streak, setStreak] = useState(3);
  const [level, setLevel] = useState(4);
  const [currentXP, setCurrentXP] = useState(340);
  const [processingId, setProcessingId] = useState<number | null>(null);
  
  const nextLevelXP = 500;

  const handleQuestClick = (id: number, completed: boolean) => {
    if (completed || processingId !== null) return;

    setProcessingId(id);

    // Délai de 2 secondes avec message
    setTimeout(() => {
        setQuests(prev => prev.map(q => {
            if (q.id === id && !q.completed) {
                setCurrentXP(curr => curr + q.xp);
                return { ...q, completed: true };
            }
            return q;
        }));
        setProcessingId(null);
    }, 2000);
  };

  const progress = (currentXP / nextLevelXP) * 100;

  return (
    <div className="scroll-reveal animate-fade-in py-24 relative overflow-hidden">
      {/* Dynamic Background with Particles */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-900 to-indigo-900 opacity-90 z-0"></div>
      <div className="absolute top-0 left-0 w-full h-full z-0 opacity-20 bg-dot-pattern"></div>
      <div className="absolute inset-0 bg-noise opacity-30 z-0 mix-blend-overlay"></div>
      
      {/* Decorative Rings */}
      <div className="absolute top-1/2 left-0 w-96 h-96 border-4 border-white/5 rounded-full -translate-y-1/2 -translate-x-1/2 animate-[spin_60s_linear_infinite]"></div>
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] border-2 border-white/5 rounded-full -translate-y-1/2 translate-x-1/3 animate-[spin_80s_linear_infinite_reverse]"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-700 rounded-full blur-[80px] animate-float opacity-50 z-0"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-pink-700 rounded-full blur-[80px] animate-float-delayed opacity-50 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-center">
            
            {/* Left: User Stats Card */}
            <div className="w-full md:w-1/3 perspective-1000">
                <div className="bg-white/10 backdrop-blur-xl border border-white/30 rounded-[2.5rem] p-8 text-white shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform transition-transform hover:scale-105 hover:rotate-1 relative overflow-hidden group">
                    <div className="absolute -top-20 -left-20 w-40 h-40 bg-white/20 rounded-full blur-2xl group-hover:translate-x-10 group-hover:translate-y-10 transition-transform duration-700"></div>
                    
                    <div className="flex items-center justify-between mb-8 relative z-10">
                        <div className="flex items-center gap-4">
                            <div className="p-4 bg-gradient-to-br from-yellow-700 to-yellow-900 text-yellow-300 rounded-2xl shadow-lg shadow-yellow-900/50">
                                <Trophy size={36} strokeWidth={2.5} className="drop-shadow-md" />
                            </div>
                            <div>
                                <h3 className="font-black text-2xl tracking-tight">Niveau {level}</h3>
                                <p className="text-indigo-200 text-sm font-bold uppercase tracking-wider">Apprenti Rebelle</p>
                            </div>
                        </div>
                        <div className="flex flex-col items-center bg-black/20 p-3 rounded-2xl border border-white/10">
                            <Flame className="text-orange-400 fill-orange-400 animate-pulse drop-shadow-lg" size={32} />
                            <span className="font-black text-xl">{streak}</span>
                            <span className="text-[10px] uppercase font-bold tracking-wider text-orange-200">Jours</span>
                        </div>
                    </div>

                    <div className="mb-2 flex justify-between text-xs font-bold uppercase tracking-wider text-indigo-100 relative z-10">
                        <span>XP : {currentXP}</span>
                        <span>Objectif : {nextLevelXP}</span>
                    </div>
                    <div className="h-5 bg-black/30 rounded-full overflow-hidden mb-8 border border-white/20 p-0.5 relative z-10 shadow-inner">
                        <div 
                            className="h-full rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 transition-all duration-1000 ease-out relative overflow-hidden shadow-lg"
                            style={{ width: `${progress}%` }}
                        >
                            <div className="absolute top-0 right-0 w-full h-full bg-white opacity-30 animate-[shimmer_2s_infinite]"></div>
                        </div>
                    </div>

                    <div className="flex gap-4 relative z-10">
                        <div className="flex-1 bg-white/10 rounded-2xl p-3 text-center border border-white/20 hover:bg-white/20 transition-colors">
                            <Star className="mx-auto mb-2 text-yellow-300 drop-shadow-md animate-[spin_5s_linear_infinite]" size={24} />
                            <div className="text-2xl font-black">12</div>
                            <div className="text-[10px] uppercase font-bold text-indigo-100">Badges</div>
                        </div>
                        <div className="flex-1 bg-white/10 rounded-2xl p-3 text-center border border-white/20 hover:bg-white/20 transition-colors">
                            <Award className="mx-auto mb-2 text-purple-300 drop-shadow-md" size={24} />
                            <div className="text-2xl font-black">Top 5%</div>
                            <div className="text-[10px] uppercase font-bold text-indigo-100">Classement</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Quest List */}
            <div className="w-full md:w-2/3">
                <div className="flex items-center gap-4 mb-8">
                    <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm shadow-xl border border-white/20">
                        <Target className="text-white" size={36} />
                    </div>
                    <div>
                        <h2 className="text-4xl font-black text-white uppercase tracking-tighter drop-shadow-lg">Défis du Jour</h2>
                        <p className="text-indigo-100 text-lg font-medium flex items-center gap-2">
                            <Zap size={18} className="text-yellow-300" /> 
                            Complétez vos quêtes pour gagner de l'XP.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    {quests.map((quest) => (
                        <div 
                            key={quest.id}
                            onClick={() => handleQuestClick(quest.id, quest.completed)}
                            className={`group cursor-pointer relative bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-2 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl overflow-hidden
                                ${quest.completed ? 'border-green-400 bg-green-900/30' : 'border-transparent hover:border-indigo-400'}
                            `}
                        >
                            {/* Loading Overlay */}
                            {processingId === quest.id && (
                                <div className="absolute inset-0 bg-neutral-900/90 z-20 flex items-center justify-center gap-3 animate-fade-in">
                                    <Loader2 className="animate-spin text-indigo-400" size={24} />
                                    <span className="font-bold text-neutral-50">Veuillez patienter...</span>
                                </div>
                            )}

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-5">
                                    <div className={`p-4 rounded-full transition-all duration-300 transform group-hover:scale-110 ${quest.completed ? 'bg-green-800 text-green-300 rotate-12' : 'bg-indigo-900 text-indigo-300 group-hover:bg-indigo-700 group-hover:text-white'}`}>
                                        {quest.completed ? <CheckCircle2 size={28} strokeWidth={3} /> : <Circle size={28} strokeWidth={2.5} />}
                                    </div>
                                    <div>
                                        <h4 className={`font-bold text-xl ${quest.completed ? 'text-green-300 line-through decoration-4 decoration-green-500/50' : 'text-neutral-50 group-hover:text-indigo-400'}`}>
                                            {quest.title}
                                        </h4>
                                        <p className="text-neutral-300 font-medium">{quest.desc}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-wider shadow-sm
                                        ${quest.completed ? 'bg-green-800/50 text-green-300' : 'bg-yellow-900/50 text-yellow-300 group-hover:bg-yellow-700 group-hover:text-yellow-100'}
                                    `}>
                                        +{quest.xp} XP
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
      
      {/* Bottom Wave Divider */}
      <div className="custom-shape-divider-bottom-1668172927 translate-y-1">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#171717"></path>
          </svg>
      </div>
    </div>
  );
};