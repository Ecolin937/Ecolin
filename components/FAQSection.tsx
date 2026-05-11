import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    question: "Comment fonctionnent les cours de 15 minutes offerts ?",
    answer: "C'est très simple ! Dans le cadre du Black Friday, le premier cours de 15 minutes est affiché à 0€. Il vous suffit de le sélectionner et de réserver un créneau. Aucune carte bancaire n'est requise pour cet essai."
  },
  {
    question: "Quelle est la différence entre PREMIUM et VIP+ ?",
    answer: "L'offre PREMIUM vous donne accès à l'IA et à 1 cours gratuit par semaine. L'offre VIP+ est illimitée : vous pouvez prendre autant de cours que vous le souhaitez dans toutes les matières, et l'IA est entièrement personnalisée pour vous."
  },
  {
    question: "Les professeurs sont-ils diplômés ?",
    answer: "NON. Chez Ecolin, on se fiche des bouts de papier. Nous ne recrutons pas sur diplôme, mais sur le talent pur, la pédagogie et l'énergie. Nos mentors sont des natifs passionnés ou des experts techniques qui savent vraiment de quoi ils parlent, pas des théoriciens académiques."
  },
  {
    question: "Puis-je annuler mon abonnement ?",
    answer: "Oui, vous pouvez annuler votre abonnement à tout moment depuis votre espace client. L'annulation prendra effet à la fin de la période de facturation en cours."
  },
  {
    question: "L'IA remplace-t-elle les mentors ?",
    answer: "Non, l'Ecolin IA est un outil d'entraînement intensif pour pratiquer entre les sessions. La véritable progression humaine se fait lors des échanges vivants avec nos mentors rebelles."
  }
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="scroll-reveal animate-fade-in max-w-3xl mx-auto py-16 px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-neutral-50 flex items-center justify-center gap-2">
          <HelpCircle className="text-indigo-400" />
          Foire Aux Questions
        </h2>
        <p className="text-neutral-300 mt-2">Tout ce que vous devez savoir sur l'esprit Ecolin.</p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="scroll-reveal animate-slide-up animate-delay-100 border border-neutral-700 rounded-2xl bg-neutral-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <button 
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex items-center justify-between p-5 text-left font-semibold text-neutral-50 focus:outline-none"
            >
              <span>{faq.question}</span>
              {openIndex === idx ? <ChevronUp className="text-indigo-400" /> : <ChevronDown className="text-neutral-400" />}
            </button>
            
            {openIndex === idx && (
              <div className="px-5 pb-5 text-neutral-300 leading-relaxed border-t border-neutral-700 bg-neutral-900/50 pt-4 animate-fade-in">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};