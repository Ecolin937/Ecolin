import React, { useState } from 'react';
import { Subject, AIFeatureType, AITool, UserTier } from '../types';
import { generateAIContent } from '../services/geminiService';
import { 
  BookOpen, Brain, Globe, MessageCircle, FileText, 
  Terminal, Smile, Zap, BarChart, Briefcase, 
  Mic, Library, HelpCircle, Code, List, Clock,
  Mail, Languages, MapPin, Music, UserCheck, CheckCircle2, MessageSquareQuote, Search,
  Lock, Camera, PenTool, Image as ImageIcon, Sparkles
} from 'lucide-react';

interface AIToolboxProps {
  currentSubject: Subject;
  userTier: UserTier;
  onRequireSubscription: () => void;
}

const TOOLS: AITool[] = [
  // Multimodal & Creative Tools
  { id: AIFeatureType.IMAGE_ANALYSIS, label: "Scan Image", icon: Camera, description: "Traduire depuis photo.", allowedSubjects: [], isMultimodal: true },
  { id: AIFeatureType.STORY_GENERATOR, label: "Histoires", icon: PenTool, description: "Créer un conte.", allowedSubjects: [] },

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
  const [uploadState, setUploadState] = useState<'IDLE' | 'UPLOADING' | 'DONE'>('IDLE'); // For Image Analysis

  // Users can try tools if they are Premium OR VIP
  const isLocked = userTier === UserTier.FREE;

  const handleToolClick = async (tool: AITool) => {
    if (isLocked) {
      onRequireSubscription();
      return;
    }

    setActiveTool(tool);
    setUploadState('IDLE'); // Reset upload state
    
    // For normal tools, generate immediately. For Multimodal, wait for user input.
    if (!tool.isMultimodal) {
        setLoading(true);
        setResult(""); 
        scrollToResult();
        try {
            const content = await generateAIContent(tool.id, currentSubject);
            setResult(content);
        } catch (e) {
            setResult("Oups ! L'IA est capricieuse. Veuillez réessayer.");
        } finally {
            setLoading(false);
        }
    } else {
        setResult(""); // Clear result waiting for upload
        scrollToResult();
    }
  };

  const handleImageUpload = async () => {
      setUploadState('UPLOADING');
      setTimeout(async () => {
          setUploadState('DONE');
          setLoading(true);
          try {
             const content = await generateAIContent(AIFeatureType.IMAGE_ANALYSIS, currentSubject);
             setResult(content);
          } finally {
             setLoading(false);
          }
      }, 2000);
  }

  const scrollToResult = () => {
      setTimeout(() => {
        document.getElementById('ai-result-area')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  }

  const filteredTools = TOOLS.filter(t => t.allowedSubjects.length === 0 || t.allowedSubjects.includes(currentSubject));
  
  const ActiveIcon = activeTool?.icon;

  return (
    <div className="scroll-reveal animate-slide-up mt-16 animate-delay-200">
      <div className="flex items-center gap-2 mb-6 justify-between">
        <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-700 rounded-lg text-indigo-200">
            <Brain size={24} />
            </div>
            <div>
            <h2 className="text-2xl font-bold text-neutral-50">Ecolin Toolbox AI ({filteredTools.length} outils)</h2>
            <p className="text-neutral-300">Une suite complète d'outils intelligents pour apprendre le {currentSubject}.</p>
            </div>
        </div>
        {isLocked && (
            <div className="hidden md:flex items-center gap-2 bg-neutral-800 px-3 py-1 rounded-full text-xs font-bold text-neutral-400 uppercase tracking-wide">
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
                        ? 'bg-neutral-800 border-neutral-700 text-neutral-400 hover:bg-neutral-700'
                        : 'bg-neutral-800 border-neutral-700 hover:border-indigo-600 hover:shadow-md text-neutral-200 hover:bg-neutral-700'
                  }
                `}
             >
               {isLocked && (
                 <div className="absolute top-2 right-2 text-neutral-500 opacity-70 group-hover:text-red-500 group-hover:scale-110 transition-all">
                    <Lock size={16} />
                 </div>
               )}
               {tool.isMultimodal && !isLocked && (
                 <div className="absolute top-2 right-2 text-indigo-400 opacity-70">
                    <Sparkles size={14} />
                 </div>
               )}
               
               <div className={`mb-2 ${isActive ? 'text-white' : isLocked ? 'text-neutral-400' : 'text-indigo-400'}`}>
                 <Icon size={20} />
               </div>
               <span className="font-semibold text-xs leading-tight">{tool.label}</span>
             </button>
           )
        })}
      </div>

      {/* Result Area */}
      {(activeTool || loading) && !isLocked && (
        <div id="ai-result-area" className="mt-8 p-6 bg-neutral-800 text-neutral-100 rounded-2xl shadow-2xl border border-neutral-700 relative overflow-hidden animate-fade-in min-h-[200px]">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <Brain size={120} />
          </div>
          
          <h3 className="text-lg font-bold text-indigo-400 mb-4 flex items-center gap-2 border-b border-neutral-700 pb-2">
            {loading ? <span className="animate-spin">⏳</span> : (ActiveIcon && <ActiveIcon size={20}/>)}
            {activeTool?.label}
          </h3>
          
          <div className="prose prose-invert max-w-none">
            {/* MULTIMODAL UPLOAD UI */}
            {activeTool?.isMultimodal && uploadState !== 'DONE' && (
                <div className="flex flex-col items-center justify-center border-2 border-dashed border-neutral-600 rounded-xl p-8 hover:bg-neutral-700 transition-colors cursor-pointer" onClick={handleImageUpload}>
                    {uploadState === 'UPLOADING' ? (
                        <>
                           <div className="animate-spin text-indigo-400 mb-4"><Zap size={32}/></div>
                           <p>Analyse de l'image en cours...</p>
                        </>
                    ) : (
                        <>
                           <ImageIcon size={48} className="text-neutral-500 mb-4" />
                           <p className="font-bold">Cliquez pour scanner un document ou une image</p>
                           <p className="text-sm text-neutral-400">Formats supportés : JPG, PNG</p>
                        </>
                    )}
                </div>
            )}

            {/* AI RESULT OR LOADING TEXT */}
            {(uploadState === 'DONE' || !activeTool?.isMultimodal) && (
                <>
                    {loading ? (
                    <div className="space-y-3 animate-pulse">
                        <div className="h-2 bg-neutral-700 rounded w-full"></div>
                        <div className="h-2 bg-neutral-700 rounded w-5/6"></div>
                        <div className="h-2 bg-neutral-700 rounded w-4/6"></div>
                        <div className="h-2 bg-neutral-700 rounded w-full"></div>
                        <p className="text-xs text-neutral-400 mt-4 text-center">L'IA Ecolin réfléchit...</p>
                    </div>
                    ) : (
                    <div className="whitespace-pre-wrap leading-relaxed text-neutral-300 text-sm md:text-base animate-fade-in">
                        {result}
                    </div>
                    )}
                </>
            )}
            
            {!loading && result && (
                <div className="mt-6 pt-4 border-t border-neutral-700 flex justify-end">
                    <button 
                        onClick={() => handleToolClick(activeTool!)} 
                        className="text-xs text-indigo-300 hover:text-white underline hover:no-underline flex items-center gap-1"
                    >
                        <Zap size={12} /> Générer une autre réponse
                    </button>
                </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};