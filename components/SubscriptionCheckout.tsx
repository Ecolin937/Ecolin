

import React, { useState } from 'react';
import { Check, ShieldCheck, FileText, ArrowRight, Lock, X, Crown, Mail, Loader2 } from 'lucide-react';

interface CheckoutProps {
  planName: string;
  price: number;
  isYearly: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const SubscriptionCheckout: React.FC<CheckoutProps> = ({ planName, price, isYearly, onClose, onConfirm }) => {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleNext = () => {
    setIsProcessing(true);
    
    // Le délai demandé de 2 secondes
    setTimeout(() => {
      setIsProcessing(false);
      if (step < 3) {
        setStep(step + 1);
      } else {
        onConfirm(); // Final confirmation logic
      }
    }, 2000);
  };

  const total = price;

  const renderButtonContent = (icon: React.ReactNode, text: string) => {
    if (isProcessing) {
      return (
        <>
          <Loader2 size={20} className="animate-spin" />
          Veuillez patienter...
        </>
      );
    }
    return (
      <>
        {icon}
        {text}
      </>
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={!isProcessing ? onClose : undefined}></div>
      
      <div className="relative bg-neutral-800 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-slide-up flex flex-col min-h-[500px] text-neutral-50">
        {/* Header */}
        <div className="bg-neutral-900 p-6 flex justify-between items-center border-b border-neutral-700">
           <div className="flex items-center gap-3">
              <div className="bg-neutral-700 p-2 rounded-lg">
                 <Lock size={20} className="text-green-400" />
              </div>
              <div>
                 <h3 className="font-bold text-lg">Commande Sécurisée</h3>
                 <p className="text-xs text-neutral-400">Validation d'abonnement</p>
              </div>
           </div>
           <button onClick={onClose} disabled={isProcessing} className="p-2 hover:bg-neutral-700 rounded-full transition disabled:opacity-50">
              <X size={20} />
           </button>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between px-12 py-6 bg-neutral-800 border-b border-neutral-700">
           {[1, 2, 3].map((s) => (
              <div key={s} className="flex flex-col items-center gap-2 relative z-10">
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500
                    ${s <= step ? 'bg-indigo-600 text-white scale-110 shadow-lg shadow-indigo-900' : 'bg-neutral-700 text-neutral-400'}
                 `}>
                    {s < step ? <Check size={14} /> : s}
                 </div>
                 <span className={`text-[10px] uppercase font-bold tracking-wider ${s <= step ? 'text-indigo-400' : 'text-neutral-500'}`}>
                    {s === 1 ? 'Panier' : s === 2 ? 'Conditions' : 'Validation'}
                 </span>
              </div>
           ))}
           {/* Line */}
           <div className="absolute top-[88px] left-[15%] right-[15%] h-0.5 bg-neutral-700 -z-0">
              <div 
                className="h-full bg-indigo-600 transition-all duration-500" 
                style={{ width: `${((step - 1) / 2) * 100}%` }}
              ></div>
           </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 flex flex-col justify-center">
           
           {/* STEP 1: SUMMARY */}
           {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                 <div className="text-center">
                    <div className="w-16 h-16 bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-400">
                       <Crown size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-neutral-50">Récapitulatif</h2>
                    <p className="text-neutral-300">Vérifiez votre sélection avant de continuer.</p>
                 </div>

                 <div className="bg-neutral-900 border border-neutral-700 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-2">
                       <span className="font-bold text-neutral-50">{planName}</span>
                       <span className="font-bold text-neutral-50">{price.toFixed(2)}€</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-neutral-300">
                       <span>Périodicité</span>
                       <span>{isYearly ? 'Annuel' : 'Mensuel'}</span>
                    </div>
                    <div className="my-3 border-t border-neutral-700"></div>
                    <div className="flex justify-between items-center font-black text-lg text-indigo-400">
                       <span>Total</span>
                       <span>{total.toFixed(2)}€</span>
                    </div>
                 </div>

                 <button 
                    onClick={handleNext}
                    disabled={isProcessing}
                    className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-900 transition-all transform hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
                 >
                    {renderButtonContent(null, "Valider le panier")} <ArrowRight size={20} className={isProcessing ? "hidden" : ""} />
                 </button>
              </div>
           )}

           {/* STEP 2: TERMS */}
           {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                 <div className="text-center">
                    <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-400">
                       <FileText size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-neutral-50">Conditions</h2>
                    <p className="text-neutral-300">Veuillez accepter les modalités de facturation.</p>
                 </div>

                 <div className="bg-neutral-900 border border-neutral-700 rounded-xl p-4 text-sm text-neutral-300 space-y-3 h-32 overflow-y-auto">
                    <p>En souscrivant à Ecolin {planName}, vous acceptez les conditions de service.</p>
                    <p><strong>Paiement Différé :</strong> Aucun paiement n'est requis aujourd'hui. Une facture vous sera envoyée ultérieurement à votre adresse email.</p>
                    <p>Vous vous engagez à régler cette facture dans les délais impartis à réception.</p>
                 </div>

                 <div className="flex items-center gap-3 bg-neutral-900 p-3 border border-neutral-700 rounded-lg cursor-pointer hover:border-indigo-600 transition">
                    <div className="w-5 h-5 rounded border-2 border-indigo-600 flex items-center justify-center bg-indigo-600 text-white">
                       <Check size={14} />
                    </div>
                    <span className="text-sm font-medium text-neutral-50">J'accepte d'être facturé ultérieurement.</span>
                 </div>

                 <button 
                    onClick={handleNext}
                    disabled={isProcessing}
                    className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-900 transition-all transform hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
                 >
                    {renderButtonContent(null, "Accepter et Continuer")} <ArrowRight size={20} className={isProcessing ? "hidden" : ""} />
                 </button>
              </div>
           )}

           {/* STEP 3: CONFIRMATION (NO CARD) */}
           {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                 <div className="text-center">
                    <div className="w-16 h-16 bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4 text-green-400 animate-pulse">
                       <Mail size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-neutral-50">Validation Finale</h2>
                    <p className="text-neutral-300">Prêt à activer votre abonnement ?</p>
                 </div>

                 <div className="bg-neutral-900 border border-neutral-700 rounded-xl p-6 text-center shadow-inner">
                    <p className="text-neutral-50 font-medium mb-2">
                        Aucun prélèvement immédiat.
                    </p>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                        En cliquant sur le bouton ci-dessous, votre abonnement <strong>{planName}</strong> sera activé instantanément. Vous recevrez les instructions de paiement par email prochainement.
                    </p>
                 </div>

                 <button 
                    onClick={handleNext}
                    disabled={isProcessing}
                    className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 shadow-xl shadow-green-900 transition-all transform hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
                 >
                    {renderButtonContent(<ShieldCheck size={20} />, "Activer mon abonnement maintenant")}
                 </button>
                 
                 <p className="text-center text-xs text-neutral-400 flex items-center justify-center gap-1">
                    <Lock size={10} /> Engagement sécurisé par Ecolin Corp.
                 </p>
              </div>
           )}

        </div>
      </div>
    </div>
  );
};