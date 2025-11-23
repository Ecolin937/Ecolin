import React from 'react';
import { Download, FileText, Video, Headphones, Lock } from 'lucide-react';

export const ResourcesSection: React.FC = () => {
  return (
    <div className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Bibliothèque de Ressources</h2>
            <p className="text-slate-500">Des fiches, des audios et des vidéos pour réviser partout.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="group relative bg-slate-50 border border-slate-200 rounded-xl p-6 hover:border-indigo-300 transition-all cursor-pointer">
                <FileText size={32} className="text-orange-500 mb-4" />
                <h3 className="font-bold text-slate-800 mb-1">100 Verbes Espagnols</h3>
                <p className="text-xs text-slate-500 mb-4">PDF • 2.4 MB</p>
                <div className="flex items-center text-indigo-600 text-xs font-bold uppercase tracking-wide">
                    <Download size={14} className="mr-1" /> Télécharger
                </div>
            </div>

            <div className="group relative bg-slate-50 border border-slate-200 rounded-xl p-6 hover:border-indigo-300 transition-all cursor-pointer">
                <Headphones size={32} className="text-blue-500 mb-4" />
                <h3 className="font-bold text-slate-800 mb-1">Podcast : La Gare</h3>
                <p className="text-xs text-slate-500 mb-4">MP3 • 15 Min</p>
                <div className="flex items-center text-indigo-600 text-xs font-bold uppercase tracking-wide">
                    <Download size={14} className="mr-1" /> Écouter
                </div>
            </div>

            <div className="group relative bg-slate-50 border border-slate-200 rounded-xl p-6 opacity-75 cursor-not-allowed">
                <div className="absolute top-3 right-3 text-slate-400"><Lock size={16} /></div>
                <Video size={32} className="text-red-500 mb-4" />
                <h3 className="font-bold text-slate-800 mb-1">Masterclass Python</h3>
                <p className="text-xs text-slate-500 mb-4">Vidéo • 45 Min</p>
                <div className="flex items-center text-slate-400 text-xs font-bold uppercase tracking-wide">
                    Réservé VIP
                </div>
            </div>

            <div className="group relative bg-slate-50 border border-slate-200 rounded-xl p-6 opacity-75 cursor-not-allowed">
                <div className="absolute top-3 right-3 text-slate-400"><Lock size={16} /></div>
                <FileText size={32} className="text-emerald-500 mb-4" />
                <h3 className="font-bold text-slate-800 mb-1">Guide de survie IT</h3>
                <p className="text-xs text-slate-500 mb-4">Ebook • 12 MB</p>
                <div className="flex items-center text-slate-400 text-xs font-bold uppercase tracking-wide">
                    Réservé PREMIUM
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};