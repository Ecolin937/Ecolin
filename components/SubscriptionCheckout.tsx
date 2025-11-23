
import React, { useState } from 'react';
import { Check, ShieldCheck, CreditCard, ArrowRight, Lock, X, Crown, FileText } from 'lucide-react';

interface CheckoutProps {
  planName: string;
  price: number;
  isYearly: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const SubscriptionCheckout: React.FC<CheckoutProps> = ({ planName, price, isYearly, onClose, onConfirm }) => {
  const [step, setStep] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleNext = () => {
    setIsAnimating(true);
    setTimeout(() => {
      if (step < 3) {
        setStep(step + 1);
        setIsAnimating(false);
      } else {
        onConfirm();
      }
    }, 300);
  };

  const total = price;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-slide-up flex flex-col min-h-[500px]">
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 flex justify-between items-center">
           <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2 rounded-lg">
                 <Lock size={20} className="text-green-400" />
              </div>
              <div>
                 <h3 className="font-bold text-lg">Paiement Sécurisé</h3>
                 <p className="text-xs text-slate-400">Transaction chiffrée SSL</p>
              </div>
           </div>
           <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition">
              <X size={20} />
           </button>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between px-12 py-6 bg-slate-50 border-b border-slate-100">
           {[1, 2, 3].map((s) => (
              <div key={s} className="flex flex-col items-center gap-2 relative z-10">
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500
                    ${s <= step ? 'bg-indigo-600 text-white scale-110 shadow-lg shadow-indigo-200' : 'bg-slate-200 text-slate-400'}
                 `}>
                    {s < step ? <Check size={14} /> : s}
                 </div>
                 <span className={`text-[10px] uppercase font-bold tracking-wider ${s <= step ? 'text-indigo-600' : 'text-slate-300'}`}>
                    {s === 1 ? 'Panier' : s === 2 ? 'Conditions' : 'Paiement'}
                 </span>
              </div>
           ))}
           {/* Line */}
           <div className="absolute top-[88px] left-[15%] right-[15%] h-0.5 bg-slate-200 -z-0">
              <div 
                className="h-full bg-indigo-600 transition-all duration-500" 
                style={{ width: `${((step - 1) / 2) * 100}%` }}
              ></div>
           </div>
        </div>

        {/* Content Area */}
        <div className={`flex-1 p-8 flex flex-col justify-center transition-opacity duration-300 ${isAnimating ? 'opacity-0 transform translate-x-4' : 'opacity-100'}`}>
           
           {/* STEP 1: SUMMARY */}
           {step === 1 && (
              <div className="space-y-6">
                 <div className="text-center">
                    <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-600">
                       <Crown size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900">Récapitulatif</h2>
                    <p className="text-slate-500">Vérifiez votre sélection avant de continuer.</p>
                 </div>

                 <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-2">
                       <span className="font-bold text-slate-700">{planName}</span>
                       <span className="font-bold text-slate-900">{price.toFixed(2)}€</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-slate-500">
                       <span>Périodicité</span>
                       <span>{isYearly ? 'Annuel' : 'Mensuel'}</span>
                    </div>
                    <div className="my-3 border-t border-slate-200"></div>
                    <div className="flex justify-between items-center font-black text-lg text-indigo-600">
                       <span>Total à payer</span>
                       <span>{total.toFixed(2)}€</span>
                    </div>
                 </div>

                 <button 
                    onClick={handleNext}
                    className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                 >
                    Valider le panier <ArrowRight size={20} />
                 </button>
              </div>
           )}

           {/* STEP 2: TERMS */}
           {step === 2 && (
              <div className="space-y-6">
                 <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                       <FileText size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900">Conditions</h2>
                    <p className="text-slate-500">Veuillez accepter les termes du service.</p>
                 </div>

                 <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-600 space-y-3 h-32 overflow-y-auto">
                    <p>En souscrivant à Ecolin {planName}, vous acceptez d'être débité immédiatement du montant indiqué.</p>
                    <p>L'abonnement se renouvelle automatiquement sauf annulation de votre part 24h avant l'échéance.</p>
                    <p><strong>Clause spéciale Ecolin :</strong> Vous vous engagez à donner le meilleur de vous-même. L'abandon n'est pas une option.</p>
                 </div>

                 <div className="flex items-center gap-3 bg-white p-3 border border-slate-200 rounded-lg cursor-pointer hover:border-indigo-300 transition">
                    <div className="w-5 h-5 rounded border-2 border-indigo-600 flex items-center justify-center bg-indigo-600 text-white">
                       <Check size={14} />
                    </div>
                    <span className="text-sm font-medium text-slate-700">Je reconnais avoir lu et accepté les CGV.</span>
                 </div>

                 <button 
                    onClick={handleNext}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                 >
                    Accepter et Continuer <ArrowRight size={20} />
                 </button>
              </div>
           )}

           {/* STEP 3: PAYMENT */}
           {step === 3 && (
              <div className="space-y-6">
                 <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600 animate-pulse">
                       <CreditCard size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900">Validation Finale</h2>
                    <p className="text-slate-500">Aucun prélèvement réel (Simulation).</p>
                 </div>

                 <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-5 text-white shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10"><ShieldCheck size={80} /></div>
                    <p className="text-xs text-slate-400 uppercase mb-1">Carte simulée</p>
                    <div className="flex items-center gap-2 mb-4">
                       <div className="w-2 h-2 rounded-full bg-green-400"></div>
                       <span className="font-mono">**** **** **** 4242</span>
                    </div>
                    <div className="flex justify-between items-end">
                       <div>
                          <p className="text-xs text-slate-400">Titulaire</p>
                          <p className="font-bold">UTILISATEUR ECOLIN</p>
                       </div>
                       <CreditCard size={24} className="opacity-80"/>
                    </div>
                 </div>

                 <button 
                    onClick={handleNext}
                    className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 shadow-xl shadow-green-200 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                 >
                    <ShieldCheck size={20} />
                    Confirmer le paiement de {total.toFixed(2)}€
                 </button>
                 
                 <p className="text-center text-xs text-slate-400 flex items-center justify-center gap-1">
                    <Lock size={10} /> Paiement 100% sécurisé par Ecolin Pay
                 </p>
              </div>
           )}

        </div>
      </div>
    </div>
  );
};
