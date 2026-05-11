import React, { useState } from 'react';
import { UserProfile, Booking, UserTier, AppSettings, Subject } from '../types';
import { 
  LayoutDashboard, BookOpen, TrendingUp, Settings, 
  Clock, Award, Flame, Calendar, Palette, LogOut, 
  Bell, Volume2, Moon, Sun, Monitor, CheckCircle2, XCircle, Lock
} from 'lucide-react';

interface UserDashboardProps {
  user: UserProfile;
  tier: UserTier;
  bookings: Booking[];
  settings: AppSettings;
  onUpdateSettings: (s: AppSettings) => void;
  onLogout: () => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ 
  user, tier, bookings, settings, onUpdateSettings, onLogout 
}) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'COURSES' | 'PROGRESS' | 'SETTINGS'>('OVERVIEW');

  const upcomingBookings = bookings.filter(b => b.status !== 'CANCELLED' && b.status !== 'COMPLETED');
  const pastBookings = bookings.filter(b => b.status === 'COMPLETED');
  
  const stats = {
    hoursStudied: bookings.length * 0.5, // Mock calculation
    xp: 340 + (bookings.length * 100),
    streak: 3
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'OVERVIEW':
        return (
          <div className="space-y-6 animate-fade-in">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="bg-gradient-to-br from-indigo-700 to-purple-800 rounded-2xl p-6 text-white shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                     <Clock className="text-indigo-300" />
                     <span className="font-bold opacity-80">Heures d'étude</span>
                  </div>
                  <div className="text-4xl font-black">{stats.hoursStudied.toFixed(1)}h</div>
               </div>
               <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                     <Flame className="text-orange-400" />
                     <span className="font-bold text-neutral-300">Série (Jours)</span>
                  </div>
                  <div className="text-4xl font-black text-neutral-50">{stats.streak} 🔥</div>
               </div>
               <div className="bg-neutral-800 border border-neutral-700 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                     <Award className="text-yellow-400" />
                     <span className="font-bold text-neutral-300">Total XP</span>
                  </div>
                  <div className="text-4xl font-black text-neutral-50">{stats.xp} XP</div>
               </div>
            </div>

            {/* Next Course */}
            <div className="bg-neutral-800 rounded-2xl border border-neutral-700 p-6 shadow-sm">
               <h3 className="font-bold text-lg text-neutral-50 mb-4">Prochain Cours</h3>
               {upcomingBookings.length > 0 ? (
                 <div className="flex items-center gap-4 bg-indigo-900/30 p-4 rounded-xl border border-indigo-900/50">
                    <div className="p-3 bg-neutral-900 rounded-lg shadow-sm">
                       <Calendar className="text-indigo-400" />
                    </div>
                    <div>
                       <h4 className="font-bold text-indigo-100">{upcomingBookings[0].courseName}</h4>
                       <p className="text-sm text-indigo-200">
                          {upcomingBookings[0].date.toLocaleDateString()} à {upcomingBookings[0].timeSlot}
                       </p>
                    </div>
                    <span className="ml-auto px-3 py-1 bg-green-700 text-green-200 text-xs font-bold rounded-full">
                       Confirmé
                    </span>
                 </div>
               ) : (
                 <div className="text-center py-8 text-neutral-400 bg-neutral-900 rounded-xl border border-dashed border-neutral-700">
                    <p>Aucun cours prévu.</p>
                    <button className="mt-2 text-indigo-400 font-bold hover:underline">Réserver maintenant</button>
                 </div>
               )}
            </div>
          </div>
        );

      case 'COURSES':
        return (
          <div className="space-y-6 animate-fade-in">
             <h3 className="font-bold text-xl mb-4">Mes Réservations</h3>
             <div className="space-y-3">
                {bookings.length === 0 ? (
                   <p className="text-neutral-300 italic">Vous n'avez pas encore réservé de cours.</p>
                ) : (
                   bookings.map((booking) => (
                      <div key={booking.id} className="bg-neutral-800 border border-neutral-700 p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm hover:shadow-md transition">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-neutral-700 rounded-full flex items-center justify-center font-bold text-xl">
                               {booking.courseName.includes('Esp') ? '🇪🇸' : booking.courseName.includes('Fra') ? '🇫🇷' : booking.courseName.includes('Info') ? '💻' : '🎓'}
                            </div>
                            <div>
                               <h4 className="font-bold text-neutral-50">{booking.courseName}</h4>
                               <p className="text-sm text-neutral-300">{booking.date.toLocaleDateString()} • {booking.timeSlot} • {booking.duration}</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-2">
                             {booking.status === 'CANCELLED' ? (
                                <span className="px-3 py-1 bg-red-900/30 text-red-300 rounded-full text-xs font-bold flex items-center gap-1"><XCircle size={12}/> Annulé</span>
                             ) : (
                                <button className="px-4 py-2 text-sm border border-neutral-700 text-neutral-200 rounded-lg hover:bg-neutral-700 font-medium">Modifier</button>
                             )}
                         </div>
                      </div>
                   ))
                )}
             </div>
          </div>
        );

      case 'PROGRESS':
        return (
          <div className="space-y-6 animate-fade-in">
             <h3 className="font-bold text-xl mb-4">Votre Parcours</h3>
             
             {/* Skill Tree Mock */}
             <div className="bg-neutral-900 text-white p-6 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-10"><Award size={100}/></div>
                <h4 className="font-bold text-lg mb-6">Arbre de Compétences (Beta)</h4>
                
                <div className="flex justify-between items-center max-w-lg mx-auto relative">
                   {/* Connection Line */}
                   <div className="absolute top-1/2 left-0 w-full h-1 bg-neutral-700 -z-0"></div>
                   
                   <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full bg-green-700 flex items-center justify-center shadow-lg shadow-green-900/50 text-white"><CheckCircle2/></div>
                      <span className="text-xs font-bold text-green-400">Débutant</span>
                   </div>
                   <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full bg-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-900/50 text-white font-bold">2</div>
                      <span className="text-xs font-bold text-indigo-400">Intermédiaire</span>
                   </div>
                   <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full bg-neutral-700 flex items-center justify-center border-2 border-neutral-600"><Lock size={16} className="text-neutral-500"/></div>
                      <span className="text-xs font-bold text-neutral-500">Avancé</span>
                   </div>
                </div>
             </div>
             
             {/* Badges */}
             <div className="grid grid-cols-4 gap-4">
                {[1,2,3,4].map(i => (
                   <div key={i} className="aspect-square bg-neutral-800 border border-neutral-700 rounded-2xl flex flex-col items-center justify-center p-2 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-help">
                      <Award className="text-yellow-400 mb-2" size={32} />
                      <span className="text-[10px] text-center font-bold text-neutral-400">Badge #{i}</span>
                   </div>
                ))}
             </div>
          </div>
        );

      case 'SETTINGS':
        return (
          <div className="space-y-6 animate-fade-in">
             <h3 className="font-bold text-xl mb-4">Paramètres</h3>
             
             <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-6">
                <h4 className="font-bold text-neutral-50 mb-4 flex items-center gap-2"><Palette size={18}/> Thème de l'interface</h4>
                <div className="flex gap-3">
                   {['indigo', 'purple', 'emerald', 'rose', 'blue'].map(color => (
                      <button
                        key={color}
                        onClick={() => onUpdateSettings({...settings, theme: color as any})}
                        className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110
                           ${color === 'indigo' ? 'bg-indigo-600 border-indigo-200' : 
                             color === 'purple' ? 'bg-purple-600 border-purple-200' :
                             color === 'emerald' ? 'bg-emerald-600 border-emerald-200' :
                             color === 'rose' ? 'bg-rose-600 border-rose-200' :
                             'bg-blue-600 border-blue-200'}
                           ${settings.theme === color ? 'ring-2 ring-offset-2 ring-neutral-500 scale-110' : ''}
                        `}
                      />
                   ))}
                </div>
             </div>

             <div className="bg-neutral-800 rounded-xl border border-neutral-700 p-6 space-y-4">
                <div className="flex items-center justify-between">
                   <span className="flex items-center gap-2 font-medium text-neutral-50"><Bell size={18}/> Notifications</span>
                   <div 
                     className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${settings.notificationsEnabled ? 'bg-green-600' : 'bg-neutral-600'}`}
                     onClick={() => onUpdateSettings({...settings, notificationsEnabled: !settings.notificationsEnabled})}
                   >
                      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${settings.notificationsEnabled ? 'translate-x-6' : ''}`}></div>
                   </div>
                </div>
                <div className="flex items-center justify-between">
                   <span className="flex items-center gap-2 font-medium text-neutral-50"><Volume2 size={18}/> Sons d'ambiance</span>
                   <div 
                     className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${settings.soundEnabled ? 'bg-green-600' : 'bg-neutral-600'}`}
                     onClick={() => onUpdateSettings({...settings, soundEnabled: !settings.soundEnabled})}
                   >
                      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${settings.soundEnabled ? 'translate-x-6' : ''}`}></div>
                   </div>
                </div>
             </div>
             
             <button onClick={onLogout} className="w-full py-3 border border-red-700 text-red-400 rounded-xl font-bold hover:bg-red-900/30 flex items-center justify-center gap-2">
                <LogOut size={18}/> Se déconnecter
             </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-neutral-900 py-8 px-4 md:px-8 text-neutral-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
         {/* Sidebar Navigation */}
         <div className="md:col-span-1">
            <div className="bg-neutral-800 rounded-3xl p-6 shadow-sm border border-neutral-700 sticky top-24">
               <div className="text-center mb-8">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full p-1 mb-4 shadow-lg shadow-indigo-900">
                     <div className="w-full h-full bg-neutral-900 rounded-full overflow-hidden">
                       <img 
                          src={user.avatarUrl || `https://ui-avatars.com/api/?name=${user.name}&background=1f2937&color=e5e7eb`} 
                          alt="Avatar" 
                          className="w-full h-full object-cover"
                        />
                     </div>
                  </div>
                  <h2 className="font-bold text-xl text-neutral-50">{user.name}</h2>
                  <span className="inline-block px-3 py-1 bg-indigo-900/30 text-indigo-400 text-xs font-bold rounded-full mt-2 uppercase tracking-wide">
                     Membre {tier}
                  </span>
               </div>

               <nav className="space-y-2">
                  <button 
                    onClick={() => setActiveTab('OVERVIEW')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'OVERVIEW' ? 'bg-indigo-700 text-white shadow-md' : 'text-neutral-300 hover:bg-neutral-700'}`}
                  >
                     <LayoutDashboard size={18} /> Aperçu
                  </button>
                  <button 
                    onClick={() => setActiveTab('COURSES')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'COURSES' ? 'bg-indigo-700 text-white shadow-md' : 'text-neutral-300 hover:bg-neutral-700'}`}
                  >
                     <BookOpen size={18} /> Mes Cours
                  </button>
                  <button 
                    onClick={() => setActiveTab('PROGRESS')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'PROGRESS' ? 'bg-indigo-700 text-white shadow-md' : 'text-neutral-300 hover:bg-neutral-700'}`}
                  >
                     <TrendingUp size={18} /> Progression
                  </button>
                  <button 
                    onClick={() => setActiveTab('SETTINGS')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'SETTINGS' ? 'bg-indigo-700 text-white shadow-md' : 'text-neutral-300 hover:bg-neutral-700'}`}
                  >
                     <Settings size={18} /> Paramètres
                  </button>
               </nav>
            </div>
         </div>

         {/* Main Content Area */}
         <div className="md:col-span-3">
             <div className="bg-neutral-800/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-xl border border-neutral-700">
                 <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-black text-neutral-50">
                       {activeTab === 'OVERVIEW' ? 'Tableau de Bord' : 
                        activeTab === 'COURSES' ? 'Mes Réservations' : 
                        activeTab === 'PROGRESS' ? 'Ma Progression' : 'Paramètres'}
                    </h2>
                    <div className="text-sm text-neutral-400 font-medium">
                       {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long'})}
                    </div>
                 </div>
                 {renderTabContent()}
             </div>
         </div>
      </div>
    </div>
  );
};