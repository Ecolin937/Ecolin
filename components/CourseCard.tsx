import React from 'react';
import { CourseData, PricingOption } from '../types';
import { Check, Clock, XCircle, Gift } from 'lucide-react';

interface CourseCardProps {
  course: CourseData;
  onSelect: (course: CourseData, pricing: PricingOption) => void;
  selectedPricing: PricingOption | null;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelect, selectedPricing }) => {
  return (
    <div className={`relative overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-xl ${course.color} bg-white group hover:-translate-y-1`}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className={`p-3 rounded-lg bg-gray-50 text-2xl`}>
             <span className="text-3xl">{course.icon}</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">{course.subject}</h3>
            <p className="text-sm text-gray-500 line-clamp-2">{course.description}</p>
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
                    ? 'bg-gray-50 border-gray-100 text-gray-400 cursor-not-allowed opacity-60' 
                    : isSelected
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600'
                      : isFree 
                        ? 'border-red-200 bg-red-50 hover:bg-red-100 hover:border-red-300 text-red-700'
                        : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50 text-gray-700'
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
                  <span className="flex items-center gap-2 text-lg font-extrabold text-red-600 animate-pulse-text">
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
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-gray-100 to-transparent rounded-full opacity-50 pointer-events-none group-hover:scale-150 transition-transform duration-500" />
    </div>
  );
};