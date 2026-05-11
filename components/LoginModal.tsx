

import React, { useState } from 'react';
import { X, ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react';
import { UserProfile } from '../types';

interface LoginModalProps {
  onLogin: (profile: UserProfile) => void;
  onClose: () => void;
}

type LoginStep = 'SELECT_PROVIDER' | 'CREDENTIALS';

export const LoginModal: React.FC<LoginModalProps> = ({ onLogin, onClose }) => {
  const [step, setStep] = useState<LoginStep>('SELECT_PROVIDER');
  const [selectedProvider, setSelectedProvider] = useState<UserProfile['provider'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleProviderClick = (provider: UserProfile['provider']) => {
    setSelectedProvider(provider);
    setStep('CREDENTIALS');
  };

  const handleBack = () => {
    setStep('SELECT_PROVIDER');
    setSelectedProvider(null);
    setEmail('');
    setPassword('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);
    // Simulation of network request (2 seconds)
    setTimeout(() => {
        onLogin({
            name: email.split('@')[0] || 'Utilisateur Ecolin',
            email: email,
            provider: selectedProvider || 'Google',
            avatarUrl: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=random`
        });
        setIsLoading(false);
    }, 2000);
  };

  const getProviderColor = (p: string | null) => {
      switch(p) {
          case 'Google': return 'text-blue-400';
          case 'Facebook': return 'text-blue-300';
          case 'Microsoft': return 'text-orange-300';
          case 'Apple': return 'text-white';
          default: return 'text-indigo-400';
      }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={!isLoading ? onClose : undefined}></div>
      <div className="relative bg-neutral-800 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-slide-up text-neutral-50">
        
        <button 
            onClick={onClose}
            disabled={isLoading}
            className="absolute top-4 right-4 p-2 bg-neutral-700 rounded-full hover:bg-neutral-600 transition z-10 disabled:opacity-50"
        >
            <X size={20} className="text-neutral-300" />
        </button>

        {step === 'SELECT_PROVIDER' ? (
            <div className="p-8 text-center">
                <div className="w-16 h-16 bg-indigo-900 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
                    <ShieldCheck size={32} className="text-indigo-400" />
                </div>
                
                <h2 className="text-2xl font-black text-neutral-50 mb-2">Bienvenue chez Ecolin</h2>
                <p className="text-neutral-300 mb-8">Connectez-vous pour sauvegarder votre progression et accéder à vos avantages.</p>

                <div className="space-y-3">
                    {/* Google */}
                    <button 
                        onClick={() => handleProviderClick('Google')}
                        className="w-full flex items-center justify-center gap-3 bg-neutral-900 border border-neutral-700 hover:bg-neutral-700 text-neutral-50 font-bold py-3 rounded-xl transition-all shadow-sm hover:shadow-md"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        Continuer avec Google
                    </button>

                    {/* Microsoft */}
                    <button 
                        onClick={() => handleProviderClick('Microsoft')}
                        className="w-full flex items-center justify-center gap-3 bg-neutral-900 border border-neutral-700 hover:bg-neutral-700 text-neutral-50 font-bold py-3 rounded-xl transition-all shadow-sm hover:shadow-md"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 23 23">
                            <path fill="#f3f3f3" d="M0 0h23v23H0z"/>
                            <path fill="#f35325" d="M1 1h10v10H1z"/>
                            <path fill="#81bc06" d="M12 1h10v10H12z"/>
                            <path fill="#05a6f0" d="M1 12h10v10H1z"/>
                            <path fill="#ffba08" d="M12 12h10v10H12z"/>
                        </svg>
                        Continuer avec Microsoft
                    </button>

                    {/* Facebook */}
                    <button 
                        onClick={() => handleProviderClick('Facebook')}
                        className="w-full flex items-center justify-center gap-3 bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold py-3 rounded-xl transition-all shadow-sm hover:shadow-md"
                    >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                        Continuer avec Facebook
                    </button>

                    {/* Apple */}
                    <button 
                        onClick={() => handleProviderClick('Apple')}
                        className="w-full flex items-center justify-center gap-3 bg-neutral-950 hover:bg-neutral-900 text-white font-bold py-3 rounded-xl transition-all shadow-sm hover:shadow-md"
                    >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.62 3.75-1.44 2.54.28 4.29 2.01 4.29 2.01-.07.07-2.75 1.6-2.75 4.9 0 3.06 2.67 4.22 2.67 4.22-.46 1.35-1.42 2.76-2.92 4.43-1.5 1.67-3.08 1.84-3.5 1.84h-.08c-.42 0-2 .17-3.5-1.5z"/>
                            <path d="M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.16 2.29-1.99 4.25-3.74 4.25z"/>
                        </svg>
                        Continuer avec Apple
                    </button>
                </div>

                <p className="mt-8 text-xs text-neutral-400">
                    En continuant, vous acceptez nos Conditions Générales et notre Politique de Confidentialité.
                </p>
            </div>
        ) : (
            <div className="p-8">
                <button 
                    onClick={handleBack}
                    disabled={isLoading}
                    className="flex items-center gap-2 text-neutral-300 hover:text-neutral-50 text-sm font-bold mb-6 disabled:opacity-50"
                >
                    <ArrowLeft size={16} />
                    Retour
                </button>

                <h2 className="text-xl font-bold text-neutral-50 mb-6 flex items-center gap-2">
                    Connexion via <span className={getProviderColor(selectedProvider)}>{selectedProvider}</span>
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-neutral-200 mb-1">Adresse email</label>
                        <input 
                            type="email" 
                            required
                            disabled={isLoading}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="votre@email.com"
                            className="w-full px-4 py-3 rounded-xl border border-neutral-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-700 outline-none transition bg-neutral-900 text-neutral-50 disabled:bg-neutral-800"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-neutral-200 mb-1">Mot de passe</label>
                        <input 
                            type="password" 
                            required
                            disabled={isLoading}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full px-4 py-3 rounded-xl border border-neutral-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-700 outline-none transition bg-neutral-900 text-neutral-50 disabled:bg-neutral-800"
                        />
                    </div>

                    <button 
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 mt-4"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 size={20} className="animate-spin" />
                                Veuillez patienter...
                            </>
                        ) : 'Se connecter'}
                    </button>
                </form>
            </div>
        )}
      </div>
    </div>
  );
};