import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CourseData, PricingOption, Subject, Booking, UserTier, UserProfile, Notification, AppSettings } from './types';
import { COURSES } from './constants';
import { CourseCard } from './components/CourseCard';
import { AIToolbox } from './components/AIToolbox';
import { AdminDashboard } from './components/AdminDashboard';
import { BookingCalendar } from './components/BookingCalendar';
import { SubscriptionSection } from './components/SubscriptionSection';
import { SubscriptionCheckout } from './components/SubscriptionCheckout'; 
import { EcolinChat } from './components/EcolinChat';
import { MethodologySection } from './components/MethodologySection';
import { CommunitySection } from './components/CommunitySection';
import { DailyChallengesSection } from './components/DailyChallengesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { LoginModal } from './components/LoginModal';
import { UserDashboard } from './components/UserDashboard'; // New Dashboard
import { NotificationCenter } from './components/NotificationCenter'; // New Notifications

import { ShoppingCart, Sparkles, GraduationCap, Loader2, Lock, X, Gift, CalendarCheck, CheckCircle, PartyPopper, Crown, User, LogOut, LogIn, Code, Globe, Zap, Heart, Bell } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<CourseData | null>(COURSES[0]); 
  const [selectedPricing, setSelectedPricing] = useState<PricingOption | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isProcessingBooking, setIsProcessingBooking] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false); 
  const [successMessage, setSuccessMessage] = useState({ title: "", sub: "" });
  const [showPromoModal, setShowPromoModal] = useState(false);
  
  // User & Subscription State with Persistence
  const [userTier, setUserTier] = useState<UserTier>(() => {
      const savedTier = localStorage.getItem('ecolin_userTier');
      if (savedTier === UserTier.PREMIUM || savedTier === UserTier.VIP) {
          return savedTier;
      }
      return UserTier.FREE;
  });

  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
      const savedProfile = localStorage.getItem('ecolin_userProfile');
      return savedProfile ? JSON.parse(savedProfile) : null;
  });

  const [showSubscriptionPrompt, setShowSubscriptionPrompt] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  // View State (HOME, DASHBOARD, ADMIN)
  const [currentView, setCurrentView] = useState<'HOME' | 'DASHBOARD' | 'ADMIN'>('HOME');

  // Settings & Notifications
  const [appSettings, setAppSettings] = useState<AppSettings>({ theme: 'indigo', notificationsEnabled: true, soundEnabled: false });
  const [notifications, setNotifications] = useState<Notification[]>([
     { id: '1', title: 'Bienvenue sur Ecolin', message: 'Découvrez nos nouvelles fonctionnalités IA.', date: new Date(), read: false, type: 'INFO' }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  // CHECKOUT STATE
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutData, setCheckoutData] = useState<{plan: string, price: number, isYearly: boolean} | null>(null);

  // Booking Slot State
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

  // State for Admin System (and User Dashboard history)
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Timer State
  const [timeLeft, setTimeLeft] = useState({ days: 6, hours: 11, minutes: 59, seconds: 7 });

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem('ecolin_userTier', userTier);
  }, [userTier]);

  useEffect(() => {
    if (userProfile) {
        localStorage.setItem('ecolin_userProfile', JSON.stringify(userProfile));
    } else {
        localStorage.removeItem('ecolin_userProfile');
    }
  }, [userProfile]);

  useEffect(() => {
    const promoTimer = setTimeout(() => {
        setShowPromoModal(true);
    }, 1500);
    return () => clearTimeout(promoTimer);
  }, []);

  useEffect(() => {
    if (userTier === UserTier.FREE) {
      const subPromptTimer = setTimeout(() => {
        setShowSubscriptionPrompt(true);
      }, 3000); 
      return () => clearTimeout(subPromptTimer);
    }
  }, [userTier]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // --- Scroll Reveal Animations ---
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);


  const handleCourseSelect = (course: CourseData, pricing: PricingOption) => {
    setSelectedCourse(course);
    setSelectedPricing(pricing);
    setSelectedDate(null);
    setSelectedTimeSlot(null);
    
    // Scroll to the area where the cart and AI tools are visible, within the courses section
    setTimeout(() => {
        document.getElementById('ai-tools')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const scrollToCourses = () => {
    setShowPromoModal(false);
    setCurrentView('HOME');
    setTimeout(() => {
        document.getElementById('courses-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const scrollToSubs = () => {
    setShowSubscriptionPrompt(false);
    document.getElementById('subscriptions')?.scrollIntoView({ behavior: 'smooth' });
  }

  const handleSlotSelect = (date: Date, time: string) => {
    setSelectedDate(date);
    setSelectedTimeSlot(time);
  };

  const startCheckout = (planName: string, price: number, isYearly: boolean) => {
      setCheckoutData({ plan: planName, price, isYearly });
      setShowCheckout(true);
  };

  const finalizeSubscription = () => {
     setShowCheckout(false);
     setIsProcessingBooking(true);
     
     setTimeout(() => {
        if (checkoutData) {
            const newBooking: Booking = {
              id: Math.random().toString(36).substr(2, 9),
              courseName: `ABONNEMENT: ${checkoutData.plan}`,
              duration: checkoutData.isYearly ? "1 An" : "1 Mois",
              price: checkoutData.price,
              date: new Date(),
              timeSlot: "Activé",
              customerName: userProfile ? userProfile.name : "Nouvel Abonné",
              status: 'COMPLETED'
            };
            setBookings(prev => [...prev, newBooking]);
            
            const newTier = checkoutData.plan.includes('VIP') ? UserTier.VIP : UserTier.PREMIUM;
            setUserTier(newTier);
            localStorage.setItem('ecolin_userTier', newTier);

            setSuccessMessage({
                title: "ABONNEMENT ACTIVÉ !",
                sub: "Vous serez poursuivi par la suite pour le paiement."
            });
            setShowSuccessModal(true);
            
            // Add notification
            setNotifications(prev => [{
                id: Date.now().toString(),
                title: "Bienvenue Membre " + newTier,
                message: "Votre abonnement est actif. Profitez de vos avantages !",
                date: new Date(),
                read: false,
                type: 'SUCCESS'
            }, ...prev]);
        }
        setIsProcessingBooking(false);
     }, 4000);
  };

  const confirmBooking = () => {
    if (!selectedCourse || !selectedPricing || !selectedDate || !selectedTimeSlot) return;

    setIsProcessingBooking(true);
    setShowBookingModal(false);
    
    setTimeout(() => {
        const newBooking: Booking = {
          id: Math.random().toString(36).substr(2, 9),
          courseName: selectedCourse.subject,
          duration: selectedPricing.durationLabel,
          price: selectedPricing.price || 0,
          date: selectedDate,
          timeSlot: selectedTimeSlot,
          customerName: userProfile ? userProfile.name : "Client Invité",
          status: 'CONFIRMED'
        };

        setBookings(prev => [...prev, newBooking]);
        setIsProcessingBooking(false);
        setSelectedPricing(null);
        setSelectedDate(null);
        setSelectedTimeSlot(null);
        
        setSuccessMessage({
            title: "COURS RÉSERVÉ !",
            sub: "C'est validé ! L'équipe Ecolin a bien reçu votre demande. Retrouvez-la dans votre tableau de bord."
        });
        setShowSuccessModal(true);
        
        // Add notification
        setNotifications(prev => [{
            id: Date.now().toString(),
            title: "Réservation Confirmée",
            message: `Votre cours de ${selectedCourse.subject} est prévu pour le ${selectedDate.toLocaleDateString()}.`,
            date: new Date(),
            read: false,
            type: 'SUCCESS'
        }, ...prev]);

    }, 6000);
  };

  const handleLogin = (profile: UserProfile) => {
      setUserProfile(profile);
      setShowLoginModal(false);
      setNotifications(prev => [{
         id: Date.now().toString(),
         title: "Connexion réussie",
         message: `Ravi de vous revoir, ${profile.name} !`,
         date: new Date(),
         read: false,
         type: 'INFO'
      }, ...prev]);
  };

  const handleLogout = () => {
      setUserProfile(null);
      setCurrentView('HOME');
  }

  // --- VIEW RENDERING ---

  if (currentView === 'ADMIN') {
    return <AdminDashboard bookings={bookings} onBack={() => setCurrentView('HOME')} />;
  }

  // User Dashboard View
  if (currentView === 'DASHBOARD' && userProfile) {
     return (
        <>
            {/* Simple Header for Dashboard */}
            <header className="bg-neutral-800 border-b border-neutral-700 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <button onClick={() => setCurrentView('HOME')} className="flex items-center gap-2 font-bold text-neutral-300 hover:text-indigo-400">
                        <ArrowRight className="rotate-180" size={20} /> Retour au site
                    </button>
                    <span className="font-black text-xl text-indigo-400">Ecolin Dashboard</span>
                </div>
            </header>
            <UserDashboard 
                user={userProfile} 
                tier={userTier} 
                bookings={bookings}
                settings={appSettings}
                onUpdateSettings={setAppSettings}
                onLogout={handleLogout}
            />
        </>
     )
  }

  // Main Home View
  return (
    <div className={`min-h-screen bg-neutral-900 flex flex-col font-sans text-neutral-50 overflow-x-hidden relative theme-${appSettings.theme}`}>
      
      {/* GLOBAL NOISE TEXTURE */}
      <div className="fixed inset-0 pointer-events-none z-[1] bg-noise opacity-40"></div>

      {/* GLOBAL DECORATIONS */}
      <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-700 rounded-full blur-[128px] opacity-10 animate-float-delayed"></div>
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-700 rounded-full blur-[128px] opacity-10 animate-float"></div>
          <div className="absolute inset-0 bg-dot-pattern opacity-10"></div>
          
          <div className="absolute top-[10%] left-[10%] opacity-2 text-indigo-700 animate-float"><Code size={200} /></div>
          <div className="absolute top-[60%] right-[5%] opacity-2 text-purple-700 animate-float-delayed"><Globe size={180} /></div>
          <div className="absolute bottom-[10%] left-[20%] opacity-2 text-red-700 animate-float"><Heart size={150} /></div>
      </div>

      {/* Banner */}
      <div className="animate-flash text-center py-3 px-4 text-sm font-extrabold tracking-widest uppercase z-30 cursor-pointer shadow-lg sticky top-0" onClick={() => setShowPromoModal(true)}>
        ⚡ OFFRE BLACK FRIDAY : COURS DE 15 MINUTES OFFERT | se termine dans {timeLeft.days}j {timeLeft.hours}h {timeLeft.minutes}m ⚡
      </div>

      {/* Header */}
      <header className="bg-neutral-800/80 border-b border-neutral-700/20 sticky top-12 z-40 backdrop-blur-xl animate-fade-in shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform" onClick={() => window.location.reload()}>
            <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 p-2.5 rounded-xl shadow-lg shadow-indigo-500/30">
                <GraduationCap className="text-white h-7 w-7" />
            </div>
            <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-purple-300 tracking-tight">
              Ecolin
            </span>
          </div>
          
          <div className="flex items-center gap-4">
             {/* Live Status Indicator */}
             <div className="hidden lg:flex items-center gap-2 bg-neutral-900/50 px-3 py-1.5 rounded-full border border-neutral-700/50">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Live AI Active</span>
             </div>

             {/* Notification Bell */}
             <div className="relative">
                <button 
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2 rounded-full hover:bg-neutral-700 transition relative"
                >
                    <Bell size={20} className="text-neutral-300" />
                    {notifications.some(n => !n.read) && (
                        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-neutral-900 animate-pulse"></span>
                    )}
                </button>
                {showNotifications && (
                    <NotificationCenter 
                        notifications={notifications} 
                        onClose={() => setShowNotifications(false)}
                        onMarkAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? {...n, read: true} : n))}
                    />
                )}
             </div>

             {userTier !== UserTier.FREE && (
                 <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 text-xs font-bold border border-yellow-300 shadow-sm animate-pulse">
                    <Crown size={14} />
                    <span>MEMBRE {userTier}</span>
                 </div>
             )}

            {userProfile ? (
                <div className="flex items-center gap-3">
                    <button onClick={() => setCurrentView('DASHBOARD')} className="flex items-center gap-2 hover:bg-neutral-700 rounded-full pr-4 transition-all group">
                        {userProfile.avatarUrl ? (
                            <img src={userProfile.avatarUrl} alt="Avatar" className="w-8 h-8 rounded-full border-2 border-neutral-900 shadow-sm" />
                        ) : (
                            <div className="w-8 h-8 rounded-full bg-indigo-700 flex items-center justify-center text-indigo-100 font-bold border border-indigo-600">
                                {userProfile.name.charAt(0)}
                            </div>
                        )}
                        <span className="hidden sm:block text-sm font-bold text-neutral-200 group-hover:text-indigo-400">{userProfile.name}</span>
                    </button>
                </div>
            ) : (
                <button 
                    onClick={() => setShowLoginModal(true)}
                    className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 animate-shine"
                >
                    <LogIn size={16} />
                    <span className="hidden sm:inline">Se connecter</span>
                </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-grow relative z-10">
        {/* HERO */}
        <div className="bg-neutral-900 text-white min-h-[95vh] flex items-center justify-center relative overflow-hidden px-4 pb-20">
          <div className="absolute inset-0 z-0">
             <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
             <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse-delayed"></div>
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-6xl mx-auto relative z-10 text-center flex flex-col items-center"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-indigo-300 text-xs font-bold tracking-[0.3em] mb-8 uppercase shadow-2xl"
            >
              <Sparkles size={14} className="text-yellow-400" />
              L'Éducation Réinventée par l'IA
            </motion.div>

            <h1 className="text-6xl md:text-[10rem] font-black tracking-tighter mb-8 leading-[0.85] drop-shadow-2xl">
              <span className="block overflow-hidden">
                <motion.span 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block"
                >
                  Apprenez.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"
                >
                  Maîtrisez.
                </motion.span>
              </span>
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-lg md:text-2xl text-neutral-400 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
            >
              Ecolin fusionne l'expertise humaine et la puissance de Gemini 3 pour une expérience d'apprentissage sans précédent.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-6"
            >
                <button 
                  onClick={scrollToCourses}
                  className="group relative bg-white text-black px-10 py-5 rounded-full font-black text-lg transition-all hover:scale-105 active:scale-95 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Commencer l'aventure <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-200 to-purple-200 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>
                <button 
                  onClick={() => document.getElementById('subscriptions')?.scrollIntoView({behavior: 'smooth'})}
                  className="bg-neutral-800/50 backdrop-blur-md border border-neutral-700 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-neutral-700 transition-all hover:scale-105 flex items-center gap-3"
                >
                  Nos Offres <Crown className="text-yellow-400" />
                </button>
            </motion.div>
          </motion.div>

          {/* Floating Stats */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 hidden md:flex justify-between items-center text-neutral-500 text-[10px] font-bold tracking-[0.2em] uppercase">
             <div className="flex items-center gap-2"><div className="w-1 h-1 bg-indigo-500 rounded-full"></div> 15,000+ Étudiants</div>
             <div className="flex items-center gap-2"><div className="w-1 h-1 bg-purple-500 rounded-full"></div> 98% Satisfaction</div>
             <div className="flex items-center gap-2"><div className="w-1 h-1 bg-pink-500 rounded-full"></div> IA Gemini 3 Intégrée</div>
          </div>
        </div>

          {/* Wave Divider Bottom */}
          <div className="custom-shape-divider-bottom-1668172927">
              <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                  <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#262626"></path>
              </svg>
          </div>

        {/* SUBSCRIPTIONS */}
        <div className="bg-neutral-800 relative py-12">
           <SubscriptionSection onSubscribe={startCheckout} userTier={userTier} />
            {/* Wave Divider Bottom */}
            <div className="custom-shape-divider-bottom-1668172927">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#171717"></path>
                </svg>
            </div>
        </div>

        {/* METHODOLOGY */}
        <MethodologySection />
        
        {/* DAILY CHALLENGES (REPLACES RESOURCES) */}
        <DailyChallengesSection />

        {/* BOOKING SECTION */}
        <div id="courses-section" className="relative py-24 bg-neutral-900">
          <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180 -translate-y-1">
               <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                  <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#171717"></path>
              </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-12">
                <div className="scroll-reveal animate-fade-in">
                  <h2 className="text-4xl font-black text-neutral-50 mb-10 flex items-center gap-4">
                    <span className="bg-indigo-600 text-white w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-xl shadow-indigo-300">1</span>
                    <span className="decorative-underline text-purple-400">Choisissez votre discipline</span>
                  </h2>
                  <div className="grid md:grid-cols-2 gap-8">
                    {COURSES.map((course, idx) => (
                      <CourseCard 
                        key={course.id} 
                        course={course} 
                        selectedPricing={selectedCourse?.id === course.id ? selectedPricing : null}
                        onSelect={handleCourseSelect}
                        animationDelay={`animate-delay-${idx * 100}`}
                      />
                    ))}
                  </div>
                </div>

                <div id="ai-tools" className="border-t border-neutral-700 pt-16">
                   <AIToolbox 
                      currentSubject={selectedCourse ? selectedCourse.subject : Subject.SPANISH} 
                      userTier={userTier}
                      onRequireSubscription={() => setShowSubscriptionPrompt(true)}
                   />
                </div>
              </div>

              <div className="lg:col-span-1 scroll-reveal animate-slide-up animate-delay-300">
                <div className="sticky top-40 bg-neutral-800/80 backdrop-blur-md rounded-[2.5rem] shadow-2xl shadow-neutral-800 border border-neutral-700 p-8">
                  <h2 className="text-2xl font-bold text-neutral-50 mb-6 flex items-center gap-2">
                    <ShoppingCart size={24} className="text-indigo-400"/>
                    Votre Panier
                  </h2>
                  
                  {selectedPricing && selectedCourse ? (
                    <div className="space-y-6 animate-fade-in">
                      <div className="flex items-center gap-4 bg-neutral-800 p-5 rounded-3xl border border-neutral-700">
                        <div className="text-4xl bg-neutral-900 p-3 rounded-2xl shadow-sm">{selectedCourse.icon}</div>
                        <div>
                          <h3 className="font-bold text-neutral-50">{selectedCourse.subject}</h3>
                          <p className="text-indigo-400 font-bold">{selectedPricing.durationLabel}</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-end border-b border-neutral-700 pb-6">
                        <span className="text-neutral-400 font-medium">Prix total</span>
                        {selectedPricing.price === 0 ? (
                              <span className="text-4xl font-black text-red-500 animate-pulse">0,00 €</span>
                          ) : (
                              <span className="text-4xl font-black text-neutral-50">
                              {selectedPricing.price?.toFixed(2)} {selectedPricing.currency}
                              </span>
                          )}
                      </div>

                      <button 
                        onClick={() => setShowBookingModal(true)}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-5 rounded-2xl transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center gap-3 text-lg animate-shine"
                      >
                        <CalendarCheck size={24} />
                        Choisir une date
                      </button>
                      
                      <p className="text-xs text-center text-neutral-400 font-medium">
                        Satisfait ou remboursé.
                      </p>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-neutral-400 border-2 border-dashed border-neutral-700 rounded-3xl">
                      <p>Veuillez sélectionner un cours et une durée.</p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
            {/* Wave Divider Bottom */}
            <div className="custom-shape-divider-bottom-1668172927">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#262626"></path>
                </svg>
            </div>
        </div>
        
        {/* COMMUNITY SECTION */}
        <div className="bg-neutral-800 relative py-12">
            <CommunitySection />
            {/* Wave Divider Bottom */}
            <div className="custom-shape-divider-bottom-1668172927">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#171717"></path>
                </svg>
            </div>
        </div>

        {/* TESTIMONIALS SECTION */}
        <div className="bg-neutral-900 relative py-12">
            <TestimonialsSection />
            {/* Wave Divider Bottom */}
            <div className="custom-shape-divider-bottom-1668172927">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#262626"></path>
                </svg>
            </div>
        </div>

        {/* FAQ SECTION */}
        <div className="bg-neutral-800 relative py-12">
            <FAQSection />
            {/* Wave Divider Bottom */}
            <div className="custom-shape-divider-bottom-1668172927">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#171717"></path>
                </svg>
            </div>
        </div>


      </main>

      {/* Footer */}
      <footer className="scroll-reveal animate-fade-in py-16 bg-neutral-900 border-t border-neutral-700 relative z-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center text-neutral-400">
          <div className="bg-indigo-900 p-3 rounded-2xl mb-6">
              <GraduationCap className="text-indigo-400 h-8 w-8" />
          </div>
          <p className="mb-2 font-bold text-neutral-50 text-lg">© 2024 Ecolin Education.</p>
          <p className="text-sm mb-8">L'excellence sans diplôme, par le résultat.</p>
          
          <button 
            onClick={() => setCurrentView('ADMIN')}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-bold uppercase tracking-wider transition-colors border border-neutral-700"
          >
            <Lock size={12} />
            Accès Staff Uniquement
          </button>
        </div>
      </footer>

      <EcolinChat />

      {/* LOGIN MODAL */}
      {showLoginModal && (
          <LoginModal 
            onLogin={handleLogin}
            onClose={() => setShowLoginModal(false)}
          />
      )}

      {/* CHECKOUT */}
      {showCheckout && checkoutData && (
         <SubscriptionCheckout 
            planName={checkoutData.plan}
            price={checkoutData.price}
            isYearly={checkoutData.isYearly}
            onClose={() => setShowCheckout(false)}
            onConfirm={finalizeSubscription}
         />
      )}

      {/* Booking Calendar */}
      {showBookingModal && !isProcessingBooking && (
         <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-md p-4">
            <div className="bg-neutral-800 rounded-[2rem] shadow-2xl p-2 animate-zoom-in relative">
               <button 
                 onClick={() => setShowBookingModal(false)}
                 className="absolute -top-4 -right-4 bg-neutral-900 text-neutral-50 p-3 rounded-full shadow-lg hover:bg-neutral-700 z-10"
               >
                 <X size={24} />
               </button>
               <BookingCalendar onSelectSlot={handleSlotSelect} />
               {selectedDate && selectedTimeSlot && (
                  <div className="p-6 border-t border-neutral-700 mt-2">
                     <p className="text-center text-neutral-300 mb-6 font-medium">
                        Vous avez choisi le <strong className="text-indigo-400">{selectedDate.toLocaleDateString()}</strong> à <strong className="text-indigo-400">{selectedTimeSlot}</strong>.
                     </p>
                     <button 
                       onClick={confirmBooking}
                       className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 shadow-xl shadow-green-200 transition-all transform hover:-translate-y-1 animate-shine"
                     >
                       Confirmer la commande
                     </button>
                  </div>
               )}
            </div>
         </div>
      )}

      {/* Loader */}
      {isProcessingBooking && (
        <div className="fixed inset-0 bg-neutral-900/90 backdrop-blur-xl z-[60] flex flex-col items-center justify-center p-8">
            <div className="w-24 h-24 mb-8 relative">
                <div className="absolute inset-0 border-4 border-indigo-700 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h3 className="text-4xl font-black mb-4 text-neutral-50 tracking-tight">Veuillez patienter</h3>
            <p className="text-neutral-300 mb-12 text-xl text-center max-w-md font-light">
              Nous préparons votre expérience Ecolin...
            </p>
            <div className="w-full max-w-md bg-neutral-800 rounded-full h-4 overflow-hidden p-1 shadow-inner">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full animate-[progress_6s_linear_forwards]" style={{width: '0%'}}></div>
              <style>{`@keyframes progress { to { width: 100%; } }`}</style>
            </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4 backdrop-blur-lg">
           <div className="bg-neutral-800 rounded-[3rem] p-10 md:p-14 max-w-lg w-full text-center animate-slide-up shadow-[0_0_100px_rgba(255,255,255,0.2)] relative overflow-hidden border-4 border-neutral-700/50">
              
              {Array.from({ length: 40 }).map((_, i) => (
                <div key={i} className="confetti" style={{
                    left: `${Math.random() * 100}%`,
                    backgroundColor: ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'][Math.floor(Math.random() * 5)],
                    animationDelay: `${Math.random() * 2}s`
                }}></div>
              ))}

              <div className="w-32 h-32 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-8 animate-[bounce_1s_infinite] shadow-2xl shadow-green-900">
                 <CheckCircle size={72} className="text-green-300" strokeWidth={2.5} />
              </div>
              
              <h2 className="text-4xl md:text-5xl font-black text-neutral-50 mb-6 tracking-tighter uppercase">{successMessage.title}</h2>
              <p className="text-neutral-300 text-lg mb-10 leading-relaxed font-medium">
                {successMessage.sub}
              </p>

              <button 
                onClick={() => setShowSuccessModal(false)}
                className="w-full bg-indigo-600 text-white font-bold py-6 rounded-2xl hover:bg-indigo-700 transition-all hover:scale-105 shadow-2xl flex items-center justify-center gap-3 text-xl animate-shine"
              >
                <PartyPopper size={28} className="text-yellow-400" />
                Génial, merci !
              </button>
           </div>
        </div>
      )}

      {/* Subscription Prompt */}
      {showSubscriptionPrompt && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowSubscriptionPrompt(false)}></div>
              <div className="relative bg-neutral-800 rounded-3xl shadow-2xl p-8 max-w-md w-full text-center animate-slide-up border border-neutral-700/20">
                  <div className="w-20 h-20 bg-gradient-to-br from-yellow-700 to-yellow-800 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-300 animate-pulse shadow-lg shadow-yellow-900">
                      <Crown size={40} />
                  </div>
                  <h3 className="text-3xl font-black mb-3 text-neutral-50">Rejoignez l'élite.</h3>
                  <p className="text-neutral-300 mb-8 font-medium">
                      Débloquez la puissance de l'IA et les cours illimités maintenant.
                  </p>
                  <div className="space-y-4">
                      <button 
                        onClick={scrollToSubs}
                        className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-xl shadow-indigo-800 transform hover:-translate-y-1 animate-shine"
                      >
                          Voir les offres PREMIUM
                      </button>
                      <button 
                        onClick={() => setShowSubscriptionPrompt(false)}
                        className="w-full text-neutral-400 py-2 text-sm hover:text-neutral-100 font-medium"
                      >
                          Je veux juste regarder
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* Promo Modal */}
      {showPromoModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setShowPromoModal(false)}></div>
           <div className="relative bg-neutral-800 rounded-[2.5rem] shadow-2xl max-w-lg w-full overflow-hidden animate-slide-up transform transition-all border border-neutral-700/20">
              <button onClick={() => setShowPromoModal(false)} className="absolute top-6 right-6 p-2 bg-neutral-700/20 hover:bg-neutral-600/40 rounded-full text-white z-20 transition"><X size={24} /></button>

              <div className="bg-black text-white p-12 relative overflow-hidden">
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-red-600 via-black to-black opacity-90"></div>
                 <div className="relative z-10 flex flex-col items-center">
                    <Gift size={64} className="mb-6 text-yellow-400 animate-bounce drop-shadow-lg" />
                    <h2 className="text-5xl font-black mb-3 italic tracking-tighter">BLACK FRIDAY</h2>
                    <div className="bg-yellow-400 text-black font-black px-4 py-1.5 text-sm uppercase tracking-widest rounded-sm shadow-lg transform -rotate-2">Offre Limitée</div>
                 </div>
              </div>

              <div className="p-10 text-center bg-neutral-900 relative">
                 <p className="text-2xl font-bold text-neutral-50 mb-8">
                    1 Cours de 15 min <br/><span className="text-red-500 text-4xl font-black underline decoration-4 decoration-yellow-400">OFFERT</span>
                 </p>

                 <div className="flex justify-center gap-3 mb-10">
                    {[{ val: timeLeft.days, label: "Jours" }, { val: timeLeft.hours, label: "Heures" }, { val: timeLeft.minutes, label: "Min" }, { val: timeLeft.seconds, label: "Sec" }].map((item, i) => (
                        <div key={i} className="bg-neutral-800 p-3 rounded-2xl min-w-[70px] border border-neutral-700 shadow-sm">
                           <div className="text-3xl font-black font-mono text-neutral-50">{item.val}</div>
                           <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">{item.label}</div>
                        </div>
                    ))}
                 </div>

                 <button 
                    onClick={scrollToCourses}
                    className="w-full bg-indigo-600 text-white text-xl font-bold py-5 rounded-2xl shadow-xl hover:bg-indigo-700 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 animate-shine"
                 >
                    J'EN PROFITE <ArrowRight size={20} />
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;