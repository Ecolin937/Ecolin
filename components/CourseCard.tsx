import React from 'react';
import { CourseData, PricingOption } from '../types';
import { Check, Clock, XCircle, Gift } from 'lucide-react';

interface CourseCardProps {
  course: CourseData;
  onSelect: (course: CourseData, pricing: PricingOption) => void;
  selectedPricing: PricingOption | null;
  animationDelay?: string; // New prop for staggered animation
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelect, selectedPricing, animationDelay = '' }) => {
  return (
    <div className={`scroll-reveal animate-slide-up ${animationDelay} relative overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-xl ${course.color} bg-neutral-800 group hover:-translate-y-1`}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className={`p-3 rounded-lg bg-neutral-700 text-2xl`}>
             <span className="text-3xl">{course.icon}</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-neutral-50">{course.subject}</h3>
            <p className="text-sm text-neutral-300 line-clamp-2">{course.description}</p>
          </div>
        </div>

        <div className="space-y-3 mt-6">
          {course.pricing.map((option, idx) => {
            const isSelected = selectedPricing?.durationMinutes === option.durationMinutes && selectedPricing?.price === option.price;
            const isUnavailable = option.price === null;
            const isFree = option.price === 0;

            return (
              <button
                key={idx}
                disabled={isUnavailable}
                onClick={() => !isUnavailable && onSelect(course, option)}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-sm font-medium transition-all relative overflow-hidden
                  ${isUnavailable 
                    ? 'bg-neutral-700 border-neutral-600 text-neutral-400 cursor-not-allowed opacity-60' 
                    : isSelected
                      ? 'border-indigo-500 bg-indigo-900/50 text-indigo-300 ring-1 ring-indigo-500'
                      : isFree 
                        ? 'border-red-400 bg-red-900/30 hover:bg-red-900/50 hover:border-red-300 text-red-300'
                        : 'border-neutral-700 hover:border-indigo-600 hover:bg-neutral-700 text-neutral-200'
                  }
                `}
              >
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{option.durationLabel}</span>
                </div>
                
                {isUnavailable ? (
                  <span className="flex items-center gap-1 text-xs uppercase font-bold tracking-wider">
                    <XCircle size={14} /> Indisponible
                  </span>
                ) : isFree ? (
                  <span className="flex items-center gap-2 text-lg font-extrabold text-red-400 animate-pulse-text">
                     <Gift size={18} />
                     GRATUIT
                  </span>
                ) : (
                  <span className="text-lg font-bold">
                    {option.price?.toFixed(2).replace('.', ',')} {option.currency}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-neutral-700 to-transparent rounded-full opacity-50 pointer-events-none group-hover:scale-150 transition-transform duration-500" />
    </div>
  );
};