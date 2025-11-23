import { CourseData, Subject, SubscriptionPlan } from './types';

export const COURSES: CourseData[] = [
  {
    id: 'spanish',
    subject: Subject.SPANISH,
    description: "Maîtrisez la langue de Cervantes avec des natifs. Idéal pour le voyage et les affaires.",
    color: "border-orange-200 hover:border-orange-400",
    icon: "🇪🇸",
    pricing: [
      { durationLabel: "15 min (OFFRE)", durationMinutes: 15, price: 0, currency: "€" },
      { durationLabel: "20 minutes", durationMinutes: 20, price: 5.99, currency: "€" },
      { durationLabel: "30 minutes", durationMinutes: 30, price: 11.99, currency: "€" },
      { durationLabel: "1 heure", durationMinutes: 60, price: 23.99, currency: "€" },
    ]
  },
  {
    id: 'french',
    subject: Subject.FRENCH,
    description: "Perfectionnez votre français. Grammaire, littérature et conversation avancée.",
    color: "border-blue-200 hover:border-blue-400",
    icon: "🇫🇷",
    pricing: [
      { durationLabel: "15 minutes", durationMinutes: 15, price: 0, currency: "€" }, // Now Free
      { durationLabel: "30 minutes", durationMinutes: 30, price: 8.00, currency: "€" },
      { durationLabel: "1 heure", durationMinutes: 60, price: 16.00, currency: "€" },
    ]
  },
  {
    id: 'it',
    subject: Subject.IT,
    description: "Programmation, bureautique et sécurité. Apprenez le code à votre rythme.",
    color: "border-emerald-200 hover:border-emerald-400",
    icon: "💻",
    pricing: [
      { durationLabel: "15 minutes", durationMinutes: 15, price: 0, currency: "€" }, // Now Free
      { durationLabel: "30 minutes", durationMinutes: 30, price: 5.99, currency: "€" },
      { durationLabel: "1 heure", durationMinutes: 60, price: 11.99, currency: "€" },
    ]
  }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'premium',
    name: 'Ecolin PREMIUM',
    priceMonthly: 11.99,
    gradient: "from-blue-500 to-indigo-600",
    buttonColor: "bg-indigo-600 hover:bg-indigo-700",
    features: [
      "Fonctionnalités intelligentes de l'app (IA)",
      "1 cours GRATUIT / semaine (Espagnol, FR ou Info)",
      "Cours de meilleure qualité (Professeurs Senior)",
      "Personnalisation des cours",
      "Support prioritaire",
      "Et encore plus d'avantages..."
    ]
  },
  {
    id: 'vip',
    name: 'Ecolin VIP+',
    priceMonthly: 23.99,
    priceYearly: 119.99,
    isRecommended: true,
    gradient: "from-slate-900 via-purple-900 to-slate-900",
    buttonColor: "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black",
    features: [
      "Cours d'Espagnol ILLIMITÉS",
      "Cours de Français ILLIMITÉS",
      "Cours d'Informatique ILLIMITÉS",
      "Tous les avantages PREMIUM inclus",
      "Fonctionnalités IA avancées & illimitées",
      "Personnalisation totale (Cours, Mails, App)",
      "Accès aux événements privés Ecolin",
      "Badge VIP+ sur votre profil",
      "ET ENCORE PLUS D'AVANTAGES !"
    ]
  }
];