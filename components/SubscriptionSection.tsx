
import React, { useState } from 'react';
import { SUBSCRIPTION_PLANS } from '../constants';
import { Check, Crown, Sparkles, Star } from 'lucide-react';
import { UserTier } from '../types';

interface SubscriptionSectionProps {
  onSubscribe: (planName: string, price: number, isYearly: boolean) => void;
  userTier: UserTier;
}

export const SubscriptionSection: React.FC<SubscriptionSectionProps> = ({ onSubscribe, userTier }) => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12 animate-fade-in">
        <h2 className="text-4xl font-black text-slate-900 mb-4 flex items-center justify-center gap-3">
          <Crown className="text-yellow-500" size={40} />
          Nos Abonnements Exclusifs
        </h2>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Passez à la vitesse supérieure. Débloquez le plein potentiel d'Ecolin avec nos offres premium.
        </p>

        {/* Toggle Switch */}
        <div className="flex items-center justify-center mt-8 gap-4">
          <span className={`font-bold ${!isYearly ? 'text-slate-900' : 'text-slate-400'}`}>Mensuel</span>
          <button 
            onClick={() => setIsYearly(!isYearly)}
            className="w-16 h-8 bg-slate-200 rounded-full relative transition-colors focus:outline-none"
          >
            <div className={`absolute top-1 w-6 h-6 bg-indigo-600 rounded-full transition-all duration-300 shadow-md ${isYearly ? 'left-9' : 'left-1'}`}></div>
          </button>
          <span className={`font-bold ${isYearly ? 'text-slate-900' : 'text-slate-400'}`}>
            Annuel <span className="text-xs text-green-600 font-extrabold bg-green-100 px-2 py-0.5 rounded-full ml-1">-60% sur VIP+</span>
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isVip = plan.id === 'vip';
          const price = isYearly && plan.priceYearly ? plan.priceYearly : plan.priceMonthly;
          const period = isYearly && plan.priceYearly ? "/an" : "/mois";
          
          // Logic for Button State
          const isCurrentPlan = (plan.id === 'premium' && userTier === UserTier.PREMIUM) || (plan.id === 'vip' && userTier === UserTier.VIP);
          const isDowngrade = plan.id === 'premium' && userTier === UserTier.VIP;
          const isUpgrade = plan.id === 'vip' && userTier === UserTier.PREMIUM;
          
          const isDisabled = isCurrentPlan || isDowngrade;
          
          let buttonText = "Je m'abonne";
          if (isCurrentPlan) buttonText = "Plan Actuel";
          if (isDowngrade) buttonText = "Inclus dans VIP";
          if (isUpgrade) buttonText = "Passer à VIP+";

          return (
            <div 
              key={plan.id}
              className={`relative rounded-3xl overflow-hidden transition-all duration-300 hover:scale-105 flex flex-col h-full
                ${isVip ? 'shadow-2xl shadow-purple-200 border-2 border-yellow-400 scale-105 z-10' : 'shadow-xl border border-slate-100 bg-white'}
                ${isDisabled ? 'opacity-80 grayscale-[0.5]' : ''}
              `}
            >
              {/* Header */}
              <div className={`p-8 text-white bg-gradient-to-br ${plan.gradient} relative overflow-hidden`}>
                {isVip && (
                  <div className="absolute top-0 right-0 bg-yellow-400 text-black text-xs font-black px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                    Meilleure Offre
                  </div>
                )}
                {isVip && <div className="absolute -bottom-10 -right-10 text-white opacity-10"><Crown size={150}/></div>}
                
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  {isVip && <Sparkles className="text-yellow-400 animate-pulse" />}
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-black">{price.toFixed(2)}€</span>
                    <span className="text-sm opacity-80 font-medium">{period}</span>
                </div>
                {isVip && isYearly && (
                   <div className="text-xs text-yellow-300 font-bold mt-1">
                      Soit seulement {(price / 12).toFixed(2)}€ /mois !
                   </div>
                )}
              </div>

              {/* Features */}
              <div className={`p-8 flex-1 ${isVip ? 'bg-slate-50' : 'bg-white'}`}>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className={`mt-1 p-1 rounded-full ${isVip ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-600'}`}>
                        <Check size={12} strokeWidth={4} />
                      </div>
                      <span className={`text-sm font-medium ${isVip ? 'text-slate-800' : 'text-slate-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Button */}
              <div className={`p-8 pt-0 ${isVip ? 'bg-slate-50' : 'bg-white'}`}>
                <button
                  disabled={isDisabled}
                  onClick={() => onSubscribe(plan.name, price, isYearly && isVip)}
                  className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2
                    ${plan.buttonColor} ${!isVip && 'text-white'}
                    ${isDisabled ? 'cursor-not-allowed bg-slate-400 hover:bg-slate-400 hover:scale-100 hover:translate-y-0 text-white' : ''}
                  `}
                >
                  {isVip ? <Star fill="black" size={18} /> : null}
                  {buttonText}
                </button>
                <p className="text-center text-xs text-gray-400 mt-3">Sans engagement, annulable à tout moment.</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
