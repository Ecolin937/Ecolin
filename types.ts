export enum Subject {
  SPANISH = 'Espagnol',
  FRENCH = 'Français',
  IT = 'Informatique'
}

export enum UserTier {
  FREE = 'FREE',
  PREMIUM = 'PREMIUM',
  VIP = 'VIP'
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl?: string;
  provider: 'Google' | 'Microsoft' | 'Facebook' | 'Apple';
}

export interface PricingOption {
  durationLabel: string;
  durationMinutes: number;
  price: number | null; // null means unavailable
  currency: string;
}

export interface CourseData {
  id: string;
  subject: Subject;
  description: string;
  color: string;
  icon: string;
  pricing: PricingOption[];
}

export interface Booking {
  id: string;
  courseName: string;
  duration: string;
  price: number;
  date: Date;
  timeSlot: string; // New field for selected time
  customerName: string;
  status?: 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly?: number; // Optional
  features: string[];
  isRecommended?: boolean;
  gradient: string;
  buttonColor: string;
}

export enum AIFeatureType {
  SYLLABUS = 'SYLLABUS',
  PLACEMENT_TEST = 'PLACEMENT_TEST',
  CULTURE_FACT = 'CULTURE_FACT',
  STUDY_PLAN = 'STUDY_PLAN',
  ROLEPLAY = 'ROLEPLAY',
  VOCAB_LIST = 'VOCAB_LIST',
  GRAMMAR_HELP = 'GRAMMAR_HELP',
  CODE_DEBUG = 'CODE_DEBUG',
  CODE_GEN = 'CODE_GEN',
  TECH_TRENDS = 'TECH_TRENDS',
  MOTIVATION = 'MOTIVATION',
  TIME_MGMT = 'TIME_MGMT',
  CAREER_ADVICE = 'CAREER_ADVICE',
  PHONETIC_GUIDE = 'PHONETIC_GUIDE',
  RESOURCE_LIST = 'RESOURCE_LIST',
  QUIZ_GENERATOR = 'QUIZ_GENERATOR',
  // New Features
  EMAIL_WRITER = 'EMAIL_WRITER',
  SLANG_TRANSLATOR = 'SLANG_TRANSLATOR',
  TRAVEL_GUIDE = 'TRAVEL_GUIDE',
  TONGUE_TWISTER = 'TONGUE_TWISTER',
  MUSIC_RECOMMENDER = 'MUSIC_RECOMMENDER',
  CODE_REVIEW = 'CODE_REVIEW',
  INTERVIEW_SIM = 'INTERVIEW_SIM',
  IDIOMS = 'IDIOMS',
  // NEW GENAI FEATURES
  STORY_GENERATOR = 'STORY_GENERATOR',
  IMAGE_ANALYSIS = 'IMAGE_ANALYSIS'
}

export interface AITool {
  id: AIFeatureType;
  label: string;
  icon: any; // Lucide icon component
  description: string;
  allowedSubjects: Subject[]; // If empty, allowed for all
  isMultimodal?: boolean; // Accepts images
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: Date;
  read: boolean;
  type: 'INFO' | 'SUCCESS' | 'WARNING';
}

export type ThemeColor = 'indigo' | 'purple' | 'blue' | 'emerald' | 'rose';

export interface AppSettings {
  theme: ThemeColor;
  notificationsEnabled: boolean;
  soundEnabled: boolean;
}