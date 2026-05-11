

import React, { useState } from 'react';
import { Download, FileText, Video, Headphones, Lock, Check, Loader2, Play, Pause } from 'lucide-react';

export const ResourcesSection: React.FC = () => {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handleDownload = (id: string) => {
    if (completedIds.includes(id)) return;
    
    setDownloadingId(id);
    // Délai de 2 secondes avec message
    setTimeout(() => {
        setDownloadingId(null);
        setCompletedIds(prev => [...prev, id]);
    }, 2000);
  };

  const handlePlay = (id: string) => {
      if (playingId === id) {
          setPlayingId(null); // Stop
      } else {
          setPlayingId(id); // Start
      }
  };

  return (
    <div className="scroll-reveal animate-fade-in py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Bibliothèque de Ressources</h2>
            <p className="text-slate-500">Des fiches, des audios et des vidéos pour réviser partout.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* PDF RESOURCE */}
            <div className="scroll-reveal animate-zoom-in animate-delay-100 group relative bg-slate-50 border border-slate-200 rounded-xl p-6 hover:border-indigo-300 transition-all">
                <FileText size={32} className="text-orange-500 mb-4" />
                <h3 className="font-bold text-slate-800 mb-1">100 Verbes Espagnols</h3>
                <p className="text-xs text-slate-500 mb-4">PDF • 2.4 MB</p>
                
                <button 
                    onClick={() => handleDownload('pdf1')}
                    disabled={downloadingId === 'pdf1' || completedIds.includes('pdf1')}
                    className={`w-full flex items-center justify-center text-xs font-bold uppercase tracking-wide py-2 rounded-lg transition-all
                        ${completedIds.includes('pdf1') 
                            ? 'bg-green-100 text-green-700 cursor-default' 
                            : downloadingId === 'pdf1'
                                ? 'bg-slate-100 text-slate-500'
                                : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                        }
                    `}
                >
                    {downloadingId === 'pdf1' ? (
                        <>
                            <Loader2 size={14} className="animate-spin mr-1" />
                            Veuillez patienter...
                        </>
                    ) : completedIds.includes('pdf1') ? (
                        <><Check size={14} className="mr-1" /> Téléchargé</>
                    ) : (
                        <><Download size={14} className="mr-1" /> Télécharger</>
                    )}
                </button>
            </div>

            {/* PODCAST RESOURCE */}
            <div className="scroll-reveal animate-zoom-in animate-delay-200 group relative bg-slate-50 border border-slate-200 rounded-xl p-6 hover:border-indigo-300 transition-all">
                <div className={`transition-all duration-500 ${playingId === 'audio1' ? 'animate-pulse' : ''}`}>
                    <Headphones size={32} className="text-blue-500 mb-4" />
                </div>
                <h3 className="font-bold text-slate-800 mb-1">Podcast : La Gare</h3>
                <p className="text-xs text-slate-500 mb-4">MP3 • 15 Min</p>
                
                <button 
                    onClick={() => handlePlay('audio1')}
                    className={`w-full flex items-center justify-center text-xs font-bold uppercase tracking-wide py-2 rounded-lg transition-all
                        ${playingId === 'audio1'
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                        }
                    `}
                >
                    {playingId === 'audio1' ? (
                        <><Pause size={14} className="mr-1" /> En écoute...</>
                    ) : (
                        <><Play size={14} className="mr-1" /> Écouter</>
                    )}
                </button>
            </div>

            {/* LOCKED RESOURCE */}
            <div className="scroll-reveal animate-zoom-in animate-delay-300 group relative bg-slate-50 border border-slate-200 rounded-xl p-6 opacity-75 cursor-not-allowed">
                <div className="absolute top-3 right-3 text-slate-400"><Lock size={16} /></div>
                <Video size={32} className="text-red-500 mb-4" />
                <h3 className="font-bold text-slate-800 mb-1">Masterclass Python</h3>
                <p className="text-xs text-slate-500 mb-4">Vidéo • 45 Min</p>
                <div className="flex items-center justify-center text-slate-400 text-xs font-bold uppercase tracking-wide py-2 bg-slate-100 rounded-lg">
                    Réservé VIP
                </div>
            </div>

            {/* LOCKED RESOURCE */}
            <div className="scroll-reveal animate-zoom-in animate-delay-400 group relative bg-slate-50 border border-slate-200 rounded-xl p-6 opacity-75 cursor-not-allowed">
                <div className="absolute top-3 right-3 text-slate-400"><Lock size={16} /></div>
                <FileText size={32} className="text-emerald-500 mb-4" />
                <h3 className="font-bold text-slate-800 mb-1">Guide de survie IT</h3>
                <p className="text-xs text-slate-500 mb-4">Ebook • 12 MB</p>
                <div className="flex items-center justify-center text-slate-400 text-xs font-bold uppercase tracking-wide py-2 bg-slate-100 rounded-lg">
                    Réservé PREMIUM
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};