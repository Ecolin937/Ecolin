import React from 'react';
import { Calendar, Clock } from 'lucide-react';

interface BookingCalendarProps {
  onSelectSlot: (date: Date, time: string) => void;
}

export const BookingCalendar: React.FC<BookingCalendarProps> = ({ onSelectSlot }) => {
  const today = new Date();
  const next7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(today.getDate() + i);
    return d;
  });

  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"
  ];

  const [selectedDate, setSelectedDate] = React.useState<Date>(today);
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);

  const handleConfirm = () => {
    if (selectedDate && selectedTime) {
      onSelectSlot(selectedDate, selectedTime);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric' }).format(date);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-xl p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Calendar size={20} className="text-indigo-600" />
        Choisissez un créneau
      </h3>

      {/* Date Selection */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Jours disponibles</label>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {next7Days.map((date, idx) => {
            const isSelected = date.toDateString() === selectedDate.toDateString();
            return (
              <button
                key={idx}
                onClick={() => { setSelectedDate(date); setSelectedTime(null); }}
                className={`flex-shrink-0 flex flex-col items-center justify-center w-16 h-20 rounded-xl border transition-all
                  ${isSelected 
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' 
                    : 'bg-white border-gray-200 text-gray-700 hover:border-indigo-300'
                  }
                `}
              >
                <span className="text-xs uppercase">{new Intl.DateTimeFormat('fr-FR', { weekday: 'short' }).format(date)}</span>
                <span className="text-xl font-bold">{date.getDate()}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Selection */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Heures (Paris)</label>
        <div className="grid grid-cols-4 gap-2">
          {timeSlots.map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`py-2 px-1 rounded-lg text-sm font-medium border transition-all
                ${selectedTime === time
                  ? 'bg-indigo-100 text-indigo-700 border-indigo-300 ring-2 ring-indigo-500 ring-offset-1'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }
              `}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      <button
        disabled={!selectedTime}
        onClick={handleConfirm}
        className={`w-full py-3 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2
          ${selectedTime 
            ? 'bg-indigo-600 hover:bg-indigo-700 shadow-lg' 
            : 'bg-gray-300 cursor-not-allowed'
          }
        `}
      >
        <Clock size={18} />
        Valider ce créneau
      </button>
    </div>
  );
};