import { GoogleGenAI } from "@google/genai";
import { Subject, AIFeatureType, ChatMessage } from "../types";

const MODEL_NAME = 'gemini-2.5-flash';

export const generateAIContent = async (
  feature: AIFeatureType,
  subject: Subject,
  extraContext: string = ""
): Promise<string> => {
  
  // Sécurité: Vérifier la clé avant d'appeler l'API
  if (!process.env.API_KEY) {
    console.error("API KEY manquante");
    return "Erreur technique : La clé API n'est pas configurée. Contactez l'administration Ecolin.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    let prompt = "";

    // Construct prompts based on the expanded features list
    switch (feature) {
      case AIFeatureType.SYLLABUS:
        prompt = `Crée un plan de cours détaillé pour un cours de ${subject} d'une durée de 1 heure. Inclus 3 objectifs pédagogiques. ${extraContext}`;
        break;
      case AIFeatureType.PLACEMENT_TEST:
        prompt = `Génère un mini-test de placement (3 questions QCM) pour évaluer un élève en ${subject}. Fournis les réponses à la fin.`;
        break;
      case AIFeatureType.CULTURE_FACT:
        prompt = `Donne-moi un fait culturel fascinant, rare et amusant lié à ${subject === Subject.IT ? "l'histoire de l'informatique" : "la culture de la langue " + subject}.`;
        break;
      case AIFeatureType.STUDY_PLAN:
        prompt = `Crée un plan d'étude sur 3 jours pour un débutant en ${subject}, à raison de 20 minutes par jour.`;
        break;
      case AIFeatureType.ROLEPLAY:
        prompt = `Écris un scénario de jeu de rôle (dialogue) pour pratiquer ${subject}. Contexte: ${extraContext || "Commander au restaurant/Résoudre un bug"}.`;
        break;
      case AIFeatureType.VOCAB_LIST:
        prompt = `Donne une liste de 10 mots de vocabulaire (ou termes techniques) essentiels et avancés pour ${subject} avec définitions.`;
        break;
      case AIFeatureType.GRAMMAR_HELP:
        prompt = `Explique une règle de grammaire (ou concept de syntaxe de code) difficile en ${subject} de manière simple pour un enfant de 10 ans.`;
        break;
      case AIFeatureType.CODE_DEBUG:
        prompt = `En tant qu'expert en ${subject}, explique comment tu abordes le débogage d'un problème complexe. Donne un exemple théorique.`;
        break;
      case AIFeatureType.CODE_GEN:
        prompt = `Génère un petit snippet de code amusant ou une phrase en ${subject} qui affiche 'Hello World' de manière créative.`;
        break;
      case AIFeatureType.TECH_TRENDS:
        prompt = `Quelles sont les 3 tendances actuelles les plus importantes liées à ${subject} en 2024-2025 ?`;
        break;
      case AIFeatureType.MOTIVATION:
        prompt = `Agis comme un coach sportif agressif mais bienveillant. Motive-moi à étudier ${subject} maintenant !`;
        break;
      case AIFeatureType.TIME_MGMT:
        prompt = `Suggère une technique de gestion du temps (Pomodoro, etc.) adaptée spécifiquement à l'apprentissage de ${subject}.`;
        break;
      case AIFeatureType.CAREER_ADVICE:
        prompt = `Quels métiers peut-on faire si on maîtrise parfaitement ${subject} ? Donne des salaires moyens approximatifs en France.`;
        break;
      case AIFeatureType.PHONETIC_GUIDE:
        prompt = `Donne une phrase difficile en ${subject} et écris sa transcription phonétique approximative pour aider à la prononciation.`;
        break;
      case AIFeatureType.RESOURCE_LIST:
        prompt = `Liste 3 livres, films ou chaînes YouTube incontournables pour progresser en ${subject}.`;
        break;
      case AIFeatureType.QUIZ_GENERATOR:
        prompt = `Pose-moi une devinette difficile sur ${subject}. Attends que je réfléchisse (donne la réponse en spoiler à la fin).`;
        break;
      // New Features
      case AIFeatureType.EMAIL_WRITER:
        prompt = `Rédige un email formel en ${subject} pour demander un stage ou un renseignement. Inclus la traduction française.`;
        break;
      case AIFeatureType.SLANG_TRANSLATOR:
        prompt = `Donne 5 expressions d'argot (slang) populaires et actuelles en ${subject} avec leur signification et contexte d'utilisation.`;
        break;
      case AIFeatureType.TRAVEL_GUIDE:
        prompt = `Si je voyage dans un pays où on parle ${subject} (ou la Silicon Valley pour l'IT), quels sont les 3 lieux insolites à visiter ?`;
        break;
      case AIFeatureType.TONGUE_TWISTER:
        prompt = `Génère un virelangue (tongue twister) très difficile en ${subject} pour exercer ma diction.`;
        break;
      case AIFeatureType.MUSIC_RECOMMENDER:
        prompt = `Recommande 3 chansons ou artistes célèbres qui chantent en ${subject} (ou de la musique pour coder) pour m'immerger.`;
        break;
      case AIFeatureType.CODE_REVIEW:
        prompt = `Quelles sont les meilleures pratiques pour faire une revue de code (Code Review) constructive en ${subject} ?`;
        break;
      case AIFeatureType.INTERVIEW_SIM:
        prompt = `Pose-moi une question classique d'entretien d'embauche pour un poste nécessitant ${subject}, et donne un exemple de réponse idéale.`;
        break;
      case AIFeatureType.IDIOMS:
        prompt = `Explique l'origine et le sens de 3 expressions idiomatiques colorées en ${subject}.`;
        break;
      default:
        prompt = `Dis quelque chose d'intelligent sur ${subject}.`;
    }

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        maxOutputTokens: 800,
        temperature: 0.7, 
      }
    });

    return response.text || "L'IA réfléchit encore... Réessayez.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    // User friendly error message
    if (error.message?.includes('API key')) {
        return "Erreur : Clé API invalide.";
    }
    return "L'IA est momentanément indisponible. Veuillez réessayer dans quelques secondes.";
  }
};

export const chatWithEcolin = async (history: ChatMessage[], newMessage: string): Promise<string> => {
    if (!process.env.API_KEY) {
        return "Je ne peux pas répondre pour le moment (Clé API manquante).";
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const chat = ai.chats.create({
            model: MODEL_NAME,
            config: {
                systemInstruction: "Tu es Ecolin, un assistant virtuel joyeux et utile pour une école de langue et d'informatique. Tu aides les élèves à choisir des cours, tu donnes des conseils d'apprentissage et tu es toujours poli. Tes réponses sont courtes (max 50 mots).",
            },
            history: history.map(h => ({
                role: h.role,
                parts: [{ text: h.text }]
            }))
        });

        const result = await chat.sendMessage({ message: newMessage });
        return result.text || "Je n'ai pas compris.";
    } catch (error) {
        console.error("Chat Error:", error);
        return "Désolé, je rencontre un problème de connexion.";
    }
}