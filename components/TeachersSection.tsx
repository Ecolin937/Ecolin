import React from 'react';
import { Star, Award } from 'lucide-react';

const TEACHERS = [
  {
    name: "Elena Rodriguez",
    subject: "Espagnol",
    role: "Senior Professor",
    desc: "Spécialiste de la littérature hispanique et de la conversation d'affaires.",
    color: "bg-orange-100 text-orange-600",
    initials: "ER"
  },
  {
    name: "Jean-Pierre Dubois",
    subject: "Français",
    role: "Docteur en Lettres",
    desc: "Ancien professeur à la Sorbonne, passionné par la poésie et la grammaire.",
    color: "bg-blue-100 text-blue-600",
    initials: "JD"
  },
  {
    name: "Sarah Conner",
    subject: "Informatique",
    role: "Lead Developer",
    desc: "Expert Fullstack et Cybersécurité. Elle rend le code accessible à tous.",
    color: "bg-emerald-100 text-emerald-600",
    initials: "SC"
  }
];

export const TeachersSection: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Nos Professeurs Stars</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Apprenez avec les meilleurs. Notre équipe est composée d'experts certifiés dédiés à votre réussite.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TEACHERS.map((teacher, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 border border-slate-100 shadow-sm hover:shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold ${teacher.color}`}>
                  {teacher.initials}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">{teacher.name}</h3>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                    {teacher.subject}
                  </span>
                </div>
              </div>
              
              <div className="mb-4 flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                "{teacher.desc}"
              </p>

              <div className="pt-4 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-400 font-medium">
                <Award size={14} />
                <span>Certifié Ecolin Excellence</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};