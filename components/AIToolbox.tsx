import React, { useState } from 'react';
import { Subject, AIFeatureType, AITool, UserTier } from '../types';
import { generateAIContent } from '../services/geminiService';
import { 
  BookOpen, Brain, Globe, MessageCircle, FileText, 
  Terminal, Smile, Zap, BarChart, Briefcase, 
  Mic, Library, HelpCircle, Code, List, Clock,
  Mail, Languages, MapPin, Music, UserCheck, CheckCircle2, MessageSquareQuote, Search,
  Lock
} from 'lucide-react';

interface AIToolboxProps {
  currentSubject: Subject;
  userTier: UserTier;
  onRequireSubscription: () => void;
}

const TOOLS: AITool[] = [
  // Existing Tools
  { id: AIFeatureType.SYLLABUS, label: "Programme", icon: BookOpen, description: "Plan de cours.", allowedSubjects: [] },
  { id: AIFeatureType.PLACEMENT_TEST, label: "Test Niveau", icon: BarChart, description: "Évaluation QCM.", allowedSubjects: [] },
  { id: AIFeatureType.CULTURE_FACT, label: "Culture", icon: Globe, description: "Faits amusants.", allowedSubjects: [] },
  { id: AIFeatureType.STUDY_PLAN, label: "Planning", icon: List, description: "Organisation.", allowedSubjects: [] },
  { id: AIFeatureType.ROLEPLAY, label: "Jeu de Rôle", icon: MessageCircle, description: "Dialogue pratique.", allowedSubjects: [] },
  { id: AIFeatureType.VOCAB_LIST, label: "Vocabulaire", icon: FileText, description: "Mots essentiels.", allowedSubjects: [] },
  { id: AIFeatureType.GRAMMAR_HELP, label: "Grammaire", icon: Brain, description: "Concepts expliqués.", allowedSubjects: [] },
  { id: AIFeatureType.CODE_DEBUG, label: "Débogage", icon: Terminal, description: "Fixer les bugs.", allowedSubjects: [Subject.IT] },
  { id: AIFeatureType.CODE_GEN, label: "Générateur Code", icon: Code, description: "Snippets rapides.", allowedSubjects: [Subject.IT] },
  { id: AIFeatureType.TECH_TRENDS, label: "Actu Tech", icon: Zap, description: "Nouveautés 2024.", allowedSubjects: [Subject.IT] },
  { id: AIFeatureType.MOTIVATION, label: "Motivation", icon: Smile, description: "Boost d'énergie.", allowedSubjects: [] },
  { id: AIFeatureType.TIME_MGMT, label: "Productivité", icon: Clock, description: "Gestion du temps.", allowedSubjects: [] },
  { id: AIFeatureType.CAREER_ADVICE, label: "Carrière", icon: Briefcase, description: "Débouchés pro.", allowedSubjects: [] },
  { id: AIFeatureType.PHONETIC_GUIDE, label: "Prononciation", icon: Mic, description: "Accent parfait.", allowedSubjects: [Subject.SPANISH, Subject.FRENCH] },
  { id: AIFeatureType.RESOURCE_LIST, label: "Ressources", icon: Library, description: "Livres & Liens.", allowedSubjects: [] },
  { id: AIFeatureType.QUIZ_GENERATOR, label: "Quiz Express", icon: HelpCircle, description: "Testez-vous.", allowedSubjects: [] },
  
  // NEW TOOLS
  { id: AIFeatureType.EMAIL_WRITER, label: "Email Pro", icon: Mail, description: "Rédiger un mail.", allowedSubjects: [] },
  { id: AIFeatureType.SLANG_TRANSLATOR, label: "Argot & Slang", icon: Languages, description: "Langage de rue.", allowedSubjects: [Subject.SPANISH, Subject.FRENCH] },
  { id: AIFeatureType.TRAVEL_GUIDE, label: "Guide Voyage", icon: MapPin, description: "Lieux à voir.", allowedSubjects: [] },
  { id: AIFeatureType.MUSIC_RECOMMENDER, label: "Musique", icon: Music, description: "Playlists.", allowedSubjects: [] },
  { id: AIFeatureType.INTERVIEW_SIM, label: "Entretien", icon: UserCheck, description: "Questions d'embauche.", allowedSubjects: [] },
  { id: AIFeatureType.CODE_REVIEW, label: "Code Review", icon: CheckCircle2, description: "Bonnes pratiques.", allowedSubjects: [Subject.IT] },
  { id: AIFeatureType.TONGUE_TWISTER, label: "Virelangue", icon: MessageSquareQuote, description: "Diction difficile.", allowedSubjects: [Subject.SPANISH, Subject.FRENCH] },
  { id: AIFeatureType.IDIOMS, label: "Expressions", icon: Search, description: "Sens caché.", allowedSubjects: [] },
];

export const AIToolbox: React.FC<AIToolboxProps> = ({ currentSubject, userTier, onRequireSubscription }) => {
  const [activeTool, setActiveTool] = useState<AITool | null>(null);
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const isLocked = userTier === UserTier.FREE;

  const handleToolClick = async (tool: AITool) => {
    if (isLocked) {
      onRequireSubscription();
      return;
    }

    setActiveTool(tool);
    setLoading(true);
    setResult("");
    
    // Auto scroll to result area
    setTimeout(() => {
        document.getElementById('ai-result-area')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    
    try {
      const content = await generateAIContent(tool.id, currentSubject);
      setResult(content);
    } catch (e) {
      setResult("Erreur lors de la génération. L'IA est peut-être surchargée. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const filteredTools = TOOLS.filter(t => t.allowedSubjects.length === 0 || t.allowedSubjects.includes(currentSubject));
  
  // Safe icon rendering
  const ActiveIcon = activeTool?.icon;

  return (
    <div className="mt-16 animate-slide-up animate-delay-200">
      <div className="flex items-center gap-2 mb-6 justify-between">
        <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
            <Brain size={24} />
            </div>
            <div>
            <h2 className="text-2xl font-bold text-gray-900">Ecolin Toolbox AI ({filteredTools.length} outils)</h2>
            <p className="text-gray-500">Une suite complète d'outils intelligents pour apprendre le {currentSubject}.</p>
            </div>
        </div>
        {isLocked && (
            <div className="hidden md:flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-500 uppercase tracking-wide">
                <Lock size={14} />
                Réservé aux membres
            </div>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {filteredTools.map((tool) => {
           const Icon = tool.icon;
           const isActive = activeTool?.id === tool.id;
           return (
             <button
                key={tool.id}
                onClick={() => handleToolClick(tool)}
                className={`group relative flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all duration-200 min-h-[110px] overflow-hidden
                  ${isActive 
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg scale-105 z-10' 
                    : isLocked
                        ? 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'
                        : 'bg-white border-gray-200 hover:border-indigo-300 hover:shadow-md text-gray-700 hover:bg-indigo-50'
                  }
                `}
             >
               {isLocked && (
                 <div className="absolute top-2 right-2 text-slate-400 opacity-70 group-hover:text-red-500 group-hover:scale-110 transition-all">
                    <Lock size={16} />
                 </div>
               )}
               
               <div className={`mb-2 ${isActive ? 'text-white' : isLocked ? 'text-slate-400' : 'text-indigo-500'}`}>
                 <Icon size={20} />
               </div>
               <span className="font-semibold text-xs leading-tight">{tool.label}</span>
             </button>
           )
        })}
      </div>

      {/* Result Area */}
      {(activeTool || loading) && !isLocked && (
        <div id="ai-result-area" className="mt-8 p-6 bg-slate-900 text-slate-100 rounded-2xl shadow-2xl border border-slate-700 relative overflow-hidden animate-fade-in min-h-[200px]">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <Brain size={120} />
          </div>
          
          <h3 className="text-lg font-bold text-indigo-400 mb-4 flex items-center gap-2 border-b border-slate-700 pb-2">
            {loading ? <span className="animate-spin">⏳</span> : (ActiveIcon && <ActiveIcon size={20}/>)}
            {activeTool?.label}
          </h3>
          
          <div className="prose prose-invert max-w-none">
            {loading ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-2 bg-slate-700 rounded w-full"></div>
                <div className="h-2 bg-slate-700 rounded w-5/6"></div>
                <div className="h-2 bg-slate-700 rounded w-4/6"></div>
                <div className="h-2 bg-slate-700 rounded w-full"></div>
              </div>
            ) : (
              <div className="whitespace-pre-wrap leading-relaxed text-slate-300 text-sm md:text-base">
                {result}
              </div>
            )}
            
            {!loading && result && (
                <div className="mt-6 pt-4 border-t border-slate-700 flex justify-end">
                    <button 
                        onClick={() => handleToolClick(activeTool!)} 
                        className="text-xs text-indigo-300 hover:text-white underline"
                    >
                        Générer une autre réponse
                    </button>
                </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};