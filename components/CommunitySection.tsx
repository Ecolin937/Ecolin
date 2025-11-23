import React from 'react';
import { MessageCircle, Heart, Share2, Users } from 'lucide-react';

const POSTS = [
  {
    user: "Sarah K.",
    avatar: "SK",
    bg: "bg-pink-500",
    content: "Quelqu'un pour pratiquer l'espagnol ce soir à 18h ? Je suis niveau débutant !",
    likes: 12,
    comments: 4
  },
  {
    user: "Marc Codeur",
    avatar: "MC",
    bg: "bg-blue-500",
    content: "Je viens de finir le module Python. L'exercice sur les boucles était intense mais génial. Besoin d'aide ?",
    likes: 24,
    comments: 8
  },
  {
    user: "Julie Prof",
    avatar: "JP",
    bg: "bg-indigo-500",
    content: "Rappel à tous les VIP+ : Le webinaire 'Secrets de la prononciation' commence dans 1h.",
    likes: 56,
    comments: 12
  }
];

export const CommunitySection: React.FC = () => {
  return (
    <div className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div>
                <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                <Users className="text-indigo-600" />
                Le Hub Communautaire
                </h2>
                <p className="text-slate-500 mt-2">Entraidez-vous, partagez vos réussites et trouvez des partenaires.</p>
            </div>
            <button className="bg-white border border-slate-300 text-slate-700 px-6 py-2 rounded-full font-bold hover:bg-slate-50 transition-colors shadow-sm">
                Rejoindre la discussion
            </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {POSTS.map((post, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
               <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-full ${post.bg} flex items-center justify-center text-white font-bold text-xs`}>
                    {post.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{post.user}</h4>
                    <span className="text-xs text-slate-400">Il y a 2h</span>
                  </div>
               </div>
               <p className="text-slate-700 text-sm mb-6 leading-relaxed">
                 {post.content}
               </p>
               <div className="flex items-center gap-4 text-slate-400 text-xs font-medium border-t border-slate-100 pt-4">
                  <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer"><Heart size={14} /> {post.likes}</span>
                  <span className="flex items-center gap-1 hover:text-indigo-500 cursor-pointer"><MessageCircle size={14} /> {post.comments}</span>
                  <span className="flex items-center gap-1 ml-auto hover:text-slate-600 cursor-pointer"><Share2 size={14} /> Partager</span>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};