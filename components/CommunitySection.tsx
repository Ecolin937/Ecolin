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
    <div className="scroll-reveal animate-fade-in py-16 bg-neutral-800 border-t border-neutral-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div className="scroll-reveal animate-slide-in-left">
                <h2 className="text-3xl font-bold text-neutral-50 flex items-center gap-3">
                <Users className="text-indigo-400" />
                Le Hub Communautaire
                </h2>
                <p className="text-neutral-300 mt-2">Entraidez-vous, partagez vos réussites et trouvez des partenaires.</p>
            </div>
            <button className="scroll-reveal animate-slide-in-right animate-delay-200 bg-neutral-900 border border-neutral-700 text-neutral-200 px-6 py-2 rounded-full font-bold hover:bg-neutral-700 transition-colors shadow-sm">
                Rejoindre la discussion
            </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {POSTS.map((post, idx) => (
            <div key={idx} className={`scroll-reveal animate-slide-up animate-delay-${100 + idx * 100} bg-neutral-900 p-6 rounded-2xl border border-neutral-700 shadow-sm hover:shadow-md transition-all`}>
               <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-full ${post.bg} flex items-center justify-center text-white font-bold text-xs`}>
                    {post.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-neutral-50">{post.user}</h4>
                    <span className="text-xs text-neutral-400">Il y a 2h</span>
                  </div>
               </div>
               <p className="text-neutral-200 text-sm mb-6 leading-relaxed">
                 {post.content}
               </p>
               <div className="flex items-center gap-4 text-neutral-400 text-xs font-medium border-t border-neutral-700 pt-4">
                  <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer"><Heart size={14} /> {post.likes}</span>
                  <span className="flex items-center gap-1 hover:text-indigo-400 cursor-pointer"><MessageCircle size={14} /> {post.comments}</span>
                  <span className="flex items-center gap-1 ml-auto hover:text-neutral-100 cursor-pointer"><Share2 size={14} /> Partager</span>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};