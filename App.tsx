
import React, { useState, useEffect } from 'react';
import { CourseData, PricingOption, Subject, Booking, UserTier, UserProfile } from './types';
import { COURSES } from './constants';
import { CourseCard } from './components/CourseCard';
import { AIToolbox } from './components/AIToolbox';
import { AdminDashboard } from './components/AdminDashboard';
import { BookingCalendar } from './components/BookingCalendar';
import { SubscriptionSection } from './components/SubscriptionSection';
import { SubscriptionCheckout } from './components/SubscriptionCheckout'; // Import new component
import { EcolinChat } from './components/EcolinChat';
import { MethodologySection } from './components/MethodologySection';
import { CommunitySection } from './components/CommunitySection';
import { ResourcesSection } from './components/ResourcesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { LoginModal } from './components/LoginModal';
import { ShoppingCart, Sparkles, GraduationCap, Loader2, Lock, X, Gift, CalendarCheck, CheckCircle, PartyPopper, Crown, User, LogOut, LogIn } from 'lucide-react';

const App: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<CourseData | null>(COURSES[0]); 
  const [selectedPricing, setSelectedPricing] = useState<PricingOption | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isProcessingBooking, setIsProcessingBooking] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false); 
  const [successMessage, setSuccessMessage] = useState({ title: "", sub: "" });
  const [showPromoModal, setShowPromoModal] = useState(false);
  
  // User & Subscription State
  const [userTier, setUserTier] = useState<UserTier>(() => {
      const savedTier = localStorage.getItem('ecolin_userTier');
      return (savedTier as UserTier) || UserTier.FREE;
  });

  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
      const savedProfile = localStorage.getItem('ecolin_userProfile');
      return savedProfile ? JSON.parse(savedProfile) : null;
  });

  const [showSubscriptionPrompt, setShowSubscriptionPrompt] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // CHECKOUT STATE
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutData, setCheckoutData] = useState<{plan: string, price: number, isYearly: boolean} | null>(null);

  // Booking Slot State
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

  // State for Admin System
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showAdmin, setShowAdmin] = useState(false);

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
    // FORCE Show Black Friday Promo on mount to ensure user sees it
    const promoTimer = setTimeout(() => {
        setShowPromoModal(true);
    }, 1500);

    return () => clearTimeout(promoTimer);
  }, []); // Only run once on mount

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

  const handleCourseSelect = (course: CourseData, pricing: PricingOption) => {
    setSelectedCourse(course);
    setSelectedPricing(pricing);
    // Reset slot selection when course changes
    setSelectedDate(null);
    setSelectedTimeSlot(null);
    window.scrollTo({ top: 800, behavior: 'smooth' }); // Adjusted scroll position for new layout
  };

  const scrollToCourses = () => {
    setShowPromoModal(false);
    document.getElementById('courses-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSubs = () => {
    setShowSubscriptionPrompt(false);
    document.getElementById('subscriptions')?.scrollIntoView({ behavior: 'smooth' });
  }

  const handleSlotSelect = (date: Date, time: string) => {
    setSelectedDate(date);
    setSelectedTimeSlot(time);
  };

  // Step 1: User clicks subscribe -> Opens Checkout Modal
  const startCheckout = (planName: string, price: number, isYearly: boolean) => {
      setCheckoutData({ plan: planName, price, isYearly });
      setShowCheckout(true);
  };

  // Step 2: User completed the 3-step checkout -> Starts loading
  const finalizeSubscription = () => {
     setShowCheckout(false); // Close the checkout modal
     setIsProcessingBooking(true); // Start the loading bar
     
     // 4 Seconds Processing for subscription
     setTimeout(() => {
        if (checkoutData) {
            const newBooking: Booking = {
              id: Math.random().toString(36).substr(2, 9),
              courseName: `ABONNEMENT: ${checkoutData.plan}`,
              duration: checkoutData.isYearly ? "1 An" : "1 Mois",
              price: checkoutData.price,
              date: new Date(),
              timeSlot: "Activé",
              customerName: userProfile ? userProfile.name : "Nouvel Abonné"
            };
            setBookings(prev => [...prev, newBooking]);
            
            // Upgrade User
            const newTier = checkoutData.plan.includes('VIP') ? UserTier.VIP : UserTier.PREMIUM;
            setUserTier(newTier);

            setSuccessMessage({
                title: "ABONNEMENT ACTIVÉ !",
                sub: "Vous serez poursuivi par la suite pour le paiement."
            });
            setShowSuccessModal(true);
        }
        setIsProcessingBooking(false);
     }, 4000);
  };

  const confirmBooking = () => {
    if (!selectedCourse || !selectedPricing || !selectedDate || !selectedTimeSlot) return;

    setIsProcessingBooking(true);
    setShowBookingModal(false); // Close calendar immediately to show loader
    
    // 6 Seconds Delay Logic
    setTimeout(() => {
        const newBooking: Booking = {
          id: Math.random().toString(36).substr(2, 9),
          courseName: selectedCourse.subject,
          duration: selectedPricing.durationLabel,
          price: selectedPricing.price || 0,
          date: selectedDate,
          timeSlot: selectedTimeSlot,
          customerName: userProfile ? userProfile.name : "Client Invité"
        };

        setBookings(prev => [...prev, newBooking]);
        
        // Reset states
        setIsProcessingBooking(false);
        setSelectedPricing(null);
        setSelectedDate(null);
        setSelectedTimeSlot(null);
        
        // Show Success Modal instead of alert
        setSuccessMessage({
            title: "COURS RÉSERVÉ !",
            sub: "C'est validé ! L'équipe Ecolin a bien reçu votre demande. Un email de confirmation vient d'être envoyé."
        });
        setShowSuccessModal(true);
    }, 6000);
  };

  const handleLogin = (profile: UserProfile) => {
      setUserProfile(profile);
      setShowLoginModal(false);
  };

  const handleLogout = () => {
      setUserProfile(null);
  }

  // If Admin Mode is active
  if (showAdmin) {
    return <AdminDashboard bookings={bookings} onBack={() => setShowAdmin(false)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 overflow-x-hidden">
      
      {/* Black Friday Top Banner - Flashing */}
      <div className="animate-flash text-center py-3 px-4 text-sm font-extrabold tracking-widest uppercase z-30 cursor-pointer" onClick={() => setShowPromoModal(true)}>
        ⚡ OFFRE BLACK FRIDAY : COURS DE 15 MINUTES OFFERT | se termine dans {timeLeft.days}j {timeLeft.hours}h {timeLeft.minutes}m ⚡
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 bg-opacity-90 backdrop-blur-md animate-fade-in shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform" onClick={() => window.location.reload()}>
            <div className="bg-gradient-to-tr from-indigo-600 to-purple-600 p-2.5 rounded-xl shadow-lg">
                <GraduationCap className="text-white h-7 w-7" />
            </div>
            <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-700">
              Ecolin
            </span>
          </div>
          
          <div className="flex items-center gap-4">
             {/* User Tier Badge */}
             {userTier !== UserTier.FREE && (
                 <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-800 text-xs font-bold border border-yellow-200 shadow-sm animate-pulse">
                    <Crown size={14} />
                    <span>MEMBRE {userTier}</span>
                 </div>
             )}

            {/* Login / Profile Section */}
            {userProfile ? (
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        {userProfile.avatarUrl ? (
                            <img src={userProfile.avatarUrl} alt="Avatar" className="w-8 h-8 rounded-full border border-slate-200" />
                        ) : (
                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                                {userProfile.name.charAt(0)}
                            </div>
                        )}
                        <span className="hidden sm:block text-sm font-medium text-slate-700">{userProfile.name}</span>
                    </div>
                    <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 transition" title="Se déconnecter">
                        <LogOut size={18} />
                    </button>
                </div>
            ) : (
                <button 
                    onClick={() => setShowLoginModal(true)}
                    className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-slate-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                    <LogIn size={16} />
                    <span className="hidden sm:inline">Se connecter</span>
                </button>
            )}

            <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100 shadow-sm">
              <Sparkles size={14} />
              <span>IA Powered</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* HUGE Hero Section */}
        <div className="bg-[#1e1b4b] text-white min-h-[85vh] flex items-center justify-center relative overflow-hidden animate-fade-in px-4">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
             <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-indigo-600 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"></div>
             <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-600 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 mix-blend-screen"></div>
          </div>
          
          <div className="max-w-5xl mx-auto relative z-10 text-center flex flex-col items-center">
            <div className="inline-block px-6 py-2 rounded-full bg-red-600 text-white text-sm font-black tracking-widest mb-8 animate-bounce shadow-red-500/50 shadow-lg border border-red-400">
              PROMO EXCEPTIONNELLE
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-tight">
              Apprenez avec <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300">
                Le Futur.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-indigo-200 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Langues & Informatique propulsées par l'Intelligence Artificielle.
              <br/>Réservez maintenant, maîtrisez demain.
            </p>
            <div className="flex flex-col md:flex-row gap-4">
                <button 
                onClick={scrollToCourses}
                className="bg-white text-indigo-900 px-10 py-5 rounded-full font-bold text-xl shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] transition-all hover:scale-105 flex items-center gap-3"
                >
                Voir les cours
                <Sparkles className="text-yellow-500" />
                </button>
                <button 
                onClick={() => document.getElementById('subscriptions')?.scrollIntoView({behavior: 'smooth'})}
                className="bg-transparent border-2 border-indigo-300 text-indigo-100 px-10 py-5 rounded-full font-bold text-xl hover:bg-indigo-900/50 transition-all hover:scale-105 flex items-center gap-3"
                >
                Nos Abonnements
                <Crown className="text-yellow-400" />
                </button>
            </div>
          </div>
        </div>

        {/* SUBSCRIPTION SECTION */}
        <div id="subscriptions" className="bg-slate-100 border-b border-slate-200">
           <SubscriptionSection 
              onSubscribe={startCheckout} 
              userTier={userTier}
           />
        </div>

        {/* METHODOLOGY SECTION (Replaces Teachers) */}
        <MethodologySection />

        {/* RESOURCES SECTION */}
        <ResourcesSection />

        <div id="courses-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-200">
          
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Left Column: Courses & Tools */}
            <div className="lg:col-span-2 space-y-12 animate-slide-up animate-delay-200">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                  <span className="bg-indigo-600 text-white w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-lg shadow-indigo-200">1</span>
                  Choisissez votre discipline
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {COURSES.map(course => (
                    <CourseCard 
                      key={course.id} 
                      course={course} 
                      selectedPricing={selectedCourse?.id === course.id ? selectedPricing : null}
                      onSelect={handleCourseSelect}
                    />
                  ))}
                </div>
              </div>

              {/* AI Features Section */}
              <div id="ai-tools" className="border-t border-slate-200 pt-12">
                 <AIToolbox 
                    currentSubject={selectedCourse ? selectedCourse.subject : Subject.SPANISH} 
                    userTier={userTier}
                    onRequireSubscription={() => setShowSubscriptionPrompt(true)}
                 />
              </div>
            </div>

            {/* Right Column: Sticky Summary & Booking */}
            <div className="lg:col-span-1 animate-slide-up animate-delay-300">
              <div className="sticky top-28 bg-white rounded-3xl shadow-2xl shadow-indigo-100 border border-slate-100 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <ShoppingCart size={24} className="text-indigo-600"/>
                  Votre Panier
                </h2>
                
                {selectedPricing && selectedCourse ? (
                  <div className="space-y-6 animate-fade-in">
                    {/* Selected Course Info */}
                    <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div className="text-4xl bg-white p-2 rounded-lg shadow-sm">{selectedCourse.icon}</div>
                      <div>
                        <h3 className="font-bold text-lg text-slate-800">{selectedCourse.subject}</h3>
                        <p className="text-indigo-600 text-sm font-medium">{selectedPricing.durationLabel}</p>
                      </div>
                    </div>

                    {/* Price Display */}
                    <div className="flex justify-between items-end border-b border-slate-100 pb-4">
                      <span className="text-gray-500 font-medium">Prix total</span>
                      {selectedPricing.price === 0 ? (
                            <span className="text-3xl font-black text-red-600 animate-pulse">0,00 €</span>
                        ) : (
                            <span className="text-3xl font-bold text-slate-900">
                            {selectedPricing.price?.toFixed(2)} {selectedPricing.currency}
                            </span>
                        )}
                    </div>

                    <button 
                      onClick={() => setShowBookingModal(true)}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 group"
                    >
                      <CalendarCheck size={20} />
                      Choisir une date
                    </button>
                    
                    <p className="text-xs text-center text-gray-400">
                      Satisfait ou remboursé.
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
                    <p>Veuillez sélectionner un cours et une durée à gauche.</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
        
        {/* COMMUNITY SECTION */}
        <CommunitySection />

        {/* TESTIMONIALS */}
        <TestimonialsSection />

        {/* FAQ */}
        <FAQSection />

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center text-gray-500">
          <p className="mb-2 font-semibold text-slate-700">© 2024 Ecolin.</p>
          <p className="text-sm mb-6">L'excellence sans diplôme, par le résultat.</p>
          
          <button 
            onClick={() => setShowAdmin(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium transition-colors border border-slate-200"
          >
            <Lock size={12} />
            Espace Admin
          </button>
        </div>
      </footer>

      {/* Floating Chat */}
      <EcolinChat />

      {/* LOGIN MODAL */}
      {showLoginModal && (
          <LoginModal 
            onLogin={handleLogin}
            onClose={() => setShowLoginModal(false)}
          />
      )}

      {/* SUBSCRIPTION CHECKOUT MODAL */}
      {showCheckout && checkoutData && (
         <SubscriptionCheckout 
            planName={checkoutData.plan}
            price={checkoutData.price}
            isYearly={checkoutData.isYearly}
            onClose={() => setShowCheckout(false)}
            onConfirm={finalizeSubscription}
         />
      )}

      {/* Booking Calendar Modal */}
      {showBookingModal && !isProcessingBooking && (
         <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl p-2 animate-in zoom-in-95 duration-200 relative">
               <button 
                 onClick={() => setShowBookingModal(false)}
                 className="absolute -top-3 -right-3 bg-white text-gray-800 p-2 rounded-full shadow-lg hover:bg-gray-100 z-10"
               >
                 <X size={20} />
               </button>
               <BookingCalendar onSelectSlot={handleSlotSelect} />
               {selectedDate && selectedTimeSlot && (
                  <div className="p-4 border-t border-gray-100 mt-2">
                     <p className="text-center text-sm text-gray-600 mb-4">
                        Vous avez choisi le <strong>{selectedDate.toLocaleDateString()}</strong> à <strong>{selectedTimeSlot}</strong>.
                     </p>
                     <button 
                       onClick={confirmBooking}
                       className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 shadow-lg shadow-green-200"
                     >
                       Confirmer la commande
                     </button>
                  </div>
               )}
            </div>
         </div>
      )}

      {/* Processing Loader Modal */}
      {isProcessingBooking && (
        <div className="fixed inset-0 bg-white z-[60] flex flex-col items-center justify-center p-8">
            <div className="w-24 h-24 mb-8 relative">
                <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            
            <h3 className="text-3xl font-black mb-4 text-slate-900">Veuillez patienter</h3>
            <p className="text-slate-500 mb-12 text-lg text-center max-w-md">
              Nous préparons votre expérience Ecolin...
            </p>
            
            <div className="w-full max-w-md bg-gray-100 rounded-full h-3 overflow-hidden">
              <div 
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full" 
                  style={{
                      width: '100%', 
                      transition: 'width 6s linear',
                      animation: 'progress 6s linear forwards'
                  }}
              ></div>
              <style>{`
                @keyframes progress {
                  from { width: 0%; }
                  to { width: 100%; }
                }
              `}</style>
            </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-[100] flex items-center justify-center p-4 backdrop-blur-md">
           <div className="bg-white rounded-[2.5rem] p-8 md:p-12 max-w-md w-full text-center animate-slide-up shadow-[0_0_60px_rgba(255,255,255,0.3)] relative overflow-hidden">
              
              {/* Confetti Generation */}
              {Array.from({ length: 30 }).map((_, i) => (
                <div 
                    key={i} 
                    className="confetti"
                    style={{
                        left: `${Math.random() * 100}%`,
                        backgroundColor: ['#ef4444', '#3b82f6', '#10b981', '#f59e0b'][Math.floor(Math.random() * 4)],
                        animationDelay: `${Math.random() * 2}s`
                    }}
                ></div>
              ))}

              <div className="w-28 h-28 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-[bounce_1s_infinite] shadow-green-200 shadow-xl">
                 <CheckCircle size={64} className="text-green-600" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight uppercase">{successMessage.title}</h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed font-medium">
                {successMessage.sub}
              </p>

              <button 
                onClick={() => setShowSuccessModal(false)}
                className="w-full bg-slate-900 text-white font-bold py-5 rounded-2xl hover:bg-slate-800 transition-all hover:scale-105 shadow-xl flex items-center justify-center gap-2"
              >
                <PartyPopper size={24} className="text-yellow-400" />
                Génial, merci !
              </button>
           </div>
        </div>
      )}

      {/* SUBSCRIPTION PROMPT MODAL */}
      {showSubscriptionPrompt && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black bg-opacity-80 backdrop-blur-sm" onClick={() => setShowSubscriptionPrompt(false)}></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center animate-slide-up">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-600 animate-pulse">
                      <Crown size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Rejoignez l'élite Ecolin</h3>
                  <p className="text-gray-500 mb-6">
                      Pour accéder à la puissance de l'IA et aux cours illimités, choisissez un abonnement.
                  </p>
                  <div className="space-y-3">
                      <button 
                        onClick={scrollToSubs}
                        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
                      >
                          Voir les offres PREMIUM
                      </button>
                      <button 
                        onClick={() => setShowSubscriptionPrompt(false)}
                        className="w-full text-gray-400 py-2 text-sm hover:text-gray-800"
                      >
                          Je veux juste regarder
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* Black Friday Promo Modal */}
      {showPromoModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-black bg-opacity-90 backdrop-blur-md" onClick={() => setShowPromoModal(false)}></div>
           <div className="relative bg-white rounded-[2rem] shadow-2xl max-w-lg w-full overflow-hidden animate-slide-up transform transition-all">
              <button 
                onClick={() => setShowPromoModal(false)}
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white z-20"
              >
                <X size={24} />
              </button>

              <div className="bg-black text-white p-10 relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-black opacity-80"></div>
                 <div className="relative z-10 flex flex-col items-center">
                    <Gift size={48} className="mb-4 text-yellow-400 animate-bounce" />
                    <h2 className="text-4xl font-black mb-2 italic">BLACK FRIDAY</h2>
                    <div className="bg-yellow-400 text-black font-bold px-4 py-1 text-sm uppercase tracking-wider rounded-sm">Offre Limitée</div>
                 </div>
              </div>

              <div className="p-8 text-center bg-white">
                 <p className="text-2xl font-bold text-gray-800 mb-6">
                    1 Cours de 15 min <span className="text-red-600 underline decoration-4 decoration-yellow-400">OFFERT</span>
                 </p>

                 <div className="flex justify-center gap-3 mb-8">
                    {[
                       { val: timeLeft.days, label: "Jours" },
                       { val: timeLeft.hours, label: "Heures" },
                       { val: timeLeft.minutes, label: "Min" },
                       { val: timeLeft.seconds, label: "Sec" }
                    ].map((item, i) => (
                        <div key={i} className="bg-slate-100 p-3 rounded-xl min-w-[70px] border border-slate-200">
                           <div className="text-2xl font-black font-mono text-slate-900">{item.val}</div>
                           <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.label}</div>
                        </div>
                    ))}
                 </div>

                 <button 
                    onClick={scrollToCourses}
                    className="w-full bg-black text-white text-xl font-bold py-5 rounded-2xl shadow-xl hover:bg-gray-900 transition-all transform hover:scale-[1.02]"
                 >
                    J'EN PROFITE MAINTENANT
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;
