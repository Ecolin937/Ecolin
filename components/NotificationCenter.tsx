import React from 'react';
import { Bell, X, Check, Info, AlertTriangle } from 'lucide-react';
import { Notification } from '../types';

interface NotificationCenterProps {
  notifications: Notification[];
  onClose: () => void;
  onMarkAsRead: (id: string) => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({ notifications, onClose, onMarkAsRead }) => {
  return (
    <div className="absolute top-16 right-4 md:right-20 w-80 bg-neutral-800 rounded-2xl shadow-2xl border border-neutral-700 z-50 animate-slide-up overflow-hidden text-neutral-50">
      <div className="bg-neutral-900 text-white p-4 flex justify-between items-center border-b border-neutral-700">
        <h3 className="font-bold flex items-center gap-2">
          <Bell size={16} className="text-yellow-400" />
          Notifications ({notifications.filter(n => !n.read).length})
        </h3>
        <button onClick={onClose} className="hover:bg-white/10 p-1 rounded-full"><X size={16} /></button>
      </div>
      
      <div className="max-h-[300px] overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-neutral-400 text-sm">
            Aucune notification pour le moment.
          </div>
        ) : (
          notifications.map(notification => (
            <div 
              key={notification.id} 
              className={`p-4 border-b border-neutral-700 hover:bg-neutral-700 transition-colors ${notification.read ? 'opacity-60' : 'bg-indigo-900/30'}`}
              onClick={() => onMarkAsRead(notification.id)}
            >
              <div className="flex gap-3">
                <div className={`mt-1 p-1.5 rounded-full h-fit
                  ${notification.type === 'SUCCESS' ? 'bg-green-700 text-green-200' : 
                    notification.type === 'WARNING' ? 'bg-orange-700 text-orange-200' : 
                    'bg-blue-700 text-blue-200'}
                `}>
                  {notification.type === 'SUCCESS' ? <Check size={12} /> : 
                   notification.type === 'WARNING' ? <AlertTriangle size={12} /> : 
                   <Info size={12} />}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-neutral-50">{notification.title}</h4>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">{notification.message}</p>
                  <span className="text-[10px] text-neutral-400 mt-2 block">
                    {notification.date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="bg-neutral-900 p-2 text-center border-t border-neutral-700">
        <button onClick={onClose} className="text-xs text-indigo-400 font-bold hover:underline">
          Fermer
        </button>
      </div>
    </div>
  );
};