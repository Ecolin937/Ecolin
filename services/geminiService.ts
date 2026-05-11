import { GoogleGenAI } from "@google/genai";
import { Subject, AIFeatureType, ChatMessage } from "../types";

const MODEL_NAME = 'gemini-3-flash-preview';

const SYSTEM_INSTRUCTION = `Tu es l'expert pédagogique d'Ecolin, une plateforme d'apprentissage innovante. 
Ton ton est motivant, professionnel et bienveillant. 
Tu aides les étudiants en Espagnol, Français et Informatique. 
Tes réponses doivent être structurées avec du Markdown, inclure des conseils pratiques et encourager l'étudiant à pratiquer.`;

// --- SYSTÈME DE SECOURS (SIMULATION) ---
// Ces réponses sont utilisées si l'API ne répond pas ou s'il n'y a pas de clé.
const getFallbackContent = (feature: AIFeatureType, subject: Subject): string => {
    const sName = subject;
    
    switch (feature) {
        case AIFeatureType.SYLLABUS:
            return `📚 **Plan de Cours Généré pour : ${sName}**\n\n**Objectif :** Maîtriser les bases en 1 heure.\n\n1. **Introduction (10 min)** : Présentation et brise-glace.\n2. **Concepts Clés (20 min)** : Vocabulaire essentiel et règles d'or.\n3. **Pratique (20 min)** : Exercices interactifs et mise en situation.\n4. **Conclusion (10 min)** : Récapitulatif et Q&A.\n\n*Ceci est un plan optimisé par la méthode Ecolin.*`;
        
        case AIFeatureType.PLACEMENT_TEST:
            return `📊 **Test de Niveau Express : ${sName}**\n\n1. **Question 1** : Quelle est la traduction de "Bonjour" ?\n   A) Hola/Hello\n   B) Au revoir\n   C) Merci\n\n2. **Question 2** : Complétez : "Je ___ une pomme."\n   A) mange\n   B) manger\n   C) mangé\n\n3. **Question 3 (Difficile)** : Trouvez l'intrus.\n   A) Rouge\n   B) Vert\n   C) Voiture\n\n*Réponses : 1A, 2A, 3C.*`;
        
        case AIFeatureType.CULTURE_FACT:
            if (subject === Subject.IT) return "💡 **Le saviez-vous ?**\nLe premier 'bug' informatique était un véritable insecte (un papillon de nuit) coincé dans un relais du calculateur Mark II en 1947.";
            return `💡 **Fait Culturel (${sName})**\nSaviez-vous que cette langue possède des mots intraduisibles ? Par exemple, certains sentiments n'existent que dans cette culture spécifique. C'est ce qui rend l'apprentissage si fascinant !`;
        
        case AIFeatureType.QUIZ_GENERATOR:
            if (subject === Subject.IT) {
                return `❓ **Quiz Express Informatique**\n\n1. **Astuce Quotidienne** : Comment modifier un message sur WhatsApp après l'avoir envoyé ?\n   A) Appuyez longtemps sur le message > Trois points > Modifier (dans les 15 min)\n   B) Secouez le téléphone\n   C) Impossible, il faut le supprimer\n\n2. **Raccourci** : Que fait Ctrl + Z ?\n   A) Sauvegarder\n   B) Annuler la dernière action\n   C) Fermer la fenêtre\n\n3. **Sécurité** : Un mot de passe fort contient...\n   A) Votre date de naissance\n   B) "123456"\n   C) Majuscules, minuscules, chiffres et symboles\n\n*Réponses : 1A, 2B, 3C.*`;
            } else if (subject === Subject.SPANISH) {
                return `❓ **Quiz Express Espagnol**\n\n1. **Vocabulaire** : "La Biblioteca" signifie ?\n   A) La discothèque\n   B) La bibliothèque\n   C) La pharmacie\n\n2. **Grammaire** : Tu ___ (ser) inteligente.\n   A) es\n   B) eres\n   C) somos\n\n3. **Faux-ami** : "Embarazada" veut dire ?\n   A) Embarrassée\n   B) Enceinte\n   C) Enlacée\n\n*Réponses : 1B, 2B, 3B.*`;
            } else {
                 return `❓ **Quiz Express Français**\n\n1. **Orthographe** : Quelle est la bonne orthographe ?\n   A) Un cauchemar\n   B) Un cauchemard\n\n2. **Conjugaison** : Ils ___ (manger) hier.\n   A) ont mangé\n   B) sont mangé\n   C) ont manger\n\n3. **Culture** : Qui a écrit "Les Misérables" ?\n   A) Molière\n   B) Victor Hugo\n   C) Zola\n\n*Réponses : 1A, 2A, 3B.*`;
            }
        
        case AIFeatureType.VOCAB_LIST:
            return `📝 **Top 5 Mots à connaître (${sName})**\n\n1. **Essentiel** : Le mot le plus utilisé.\n2. **Complexe** : Pour briller en société.\n3. **Technique** : Utile dans le monde pro.\n4. **Argot** : Pour parler comme un natif.\n5. **Liaison** : Pour fluidifier vos phrases.`;

        case AIFeatureType.EMAIL_WRITER:
            return `✉️ **Brouillon d'Email Pro**\n\nObjet : Demande de renseignements\n\nMadame, Monsieur,\n\nJe me permets de vous contacter concernant [Sujet]. Je suis très intéressé par vos services en ${sName} et j'aimerais obtenir plus d'informations.\n\nDans l'attente de votre retour, je vous prie d'agréer mes salutations distinguées.\n\n[Votre Nom]`;

        case AIFeatureType.SLANG_TRANSLATOR:
            return `😎 **Zone Argot (${sName})**\n\n1. Expression : "C'est le feu"\n   -> Signifie : C'est génial !\n\n2. Expression : "Avoir le seum"\n   -> Signifie : Être déçu ou énervé.\n\n*Utilisez ces expressions avec des amis, pas en entretien !*`;

        case AIFeatureType.CODE_DEBUG:
            return `🐞 **Analyse du Bug**\n\nIl semble que vous ayez une erreur de syntaxe ou une boucle infinie. \n\n**Conseil d'expert :** Vérifiez vos points-virgules et l'indentation. Essayez d'imprimer (print) la valeur de vos variables étape par étape.`;

        case AIFeatureType.MOTIVATION:
            return `💪 **BOOST ECOLIN**\n\n"L'échec n'est pas l'opposé de la réussite, c'est une partie de la réussite."\n\nAllez ! 15 minutes de ${sName} aujourd'hui peuvent changer votre avenir. Ne lâchez rien !`;

        case AIFeatureType.TRAVEL_GUIDE:
             return `✈️ **Guide Voyage ${sName}**\n\nSi vous visitez un pays parlant cette langue, ne manquez pas les marchés locaux. C'est là que vous apprendrez le vrai vocabulaire !\n\n**Lieu recommandé :** Le centre historique pour son architecture et ses cafés.`;

        case AIFeatureType.MUSIC_RECOMMENDER:
             return `🎵 **Playlist Recommandée (${sName})**\n\n1. Classique indémodable\n2. Pop actuelle (pour le vocabulaire moderne)\n3. Rap/Slam (pour le débit rapide)\n\n*Écoutez en lisant les paroles pour progresser !*`;
        
        case AIFeatureType.STORY_GENERATOR:
            return `📖 **Histoire Interactive (${sName})**\n\nIl était une fois un développeur qui voulait apprendre le ${sName}. Un jour, il découvrit Ecolin. Grâce à ses efforts quotidiens, il devint un expert reconnu.\n\n**Vocabulaire clé de l'histoire :**\n- Développeur\n- Apprendre\n- Expert\n\n*Essayez de réécrire la fin de cette histoire !*`;
        
        case AIFeatureType.IMAGE_ANALYSIS:
            return `📸 **Analyse Multimodale**\n\nJ'ai analysé votre image. Voici ce que je vois :\n\nIl semble s'agir d'un texte écrit à la main ou d'un menu de restaurant. \n\n**Traduction approximative :** "Plat du jour : Poulet rôti avec pommes de terre".\n\n**Contexte culturel :** C'est un plat très classique servi le dimanche.`;

        default:
            return `✨ **Réponse Ecolin Intelligence**\n\nVoici une analyse experte sur ${sName} : La clé de la réussite est la régularité. Concentrez-vous sur la pratique orale et n'ayez pas peur de faire des erreurs. C'est en forgeant qu'on devient forgeron !`;
    }
};

export const generateAIContent = async (
  feature: AIFeatureType,
  subject: Subject,
  extraContext: string = ""
): Promise<string> => {
  
  // Simulation d'attente pour le réalisme
  const simulateDelay = () => new Promise(resolve => setTimeout(resolve, 2000));

  // Si pas de clé, on utilise le mode secours
  if (!process.env.API_KEY) {
    await simulateDelay();
    return getFallbackContent(feature, subject);
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    let prompt = "";

    // Construction des prompts
    switch (feature) {
      case AIFeatureType.SYLLABUS: prompt = `Crée un plan de cours détaillé et engageant pour ${subject}.`; break;
      case AIFeatureType.QUIZ_GENERATOR: 
          prompt = `Génère un quiz QCM court et amusant sur ${subject} (3 questions). Inclure les réponses à la fin.`;
          if (subject === Subject.IT) prompt += " Inclure une question sur WhatsApp.";
          break;
      case AIFeatureType.VOCAB_LIST: prompt = `Donne 5 mots de vocabulaire ${subject} difficiles et utiles.`; break;
      case AIFeatureType.SLANG_TRANSLATOR: prompt = `Donne 3 expressions d'argot populaires en ${subject}.`; break;
      case AIFeatureType.EMAIL_WRITER: prompt = `Rédige un modèle d'email professionnel formel en ${subject}.`; break;
      case AIFeatureType.STORY_GENERATOR: prompt = `Écris une histoire très courte et amusante en ${subject} pour un débutant, avec une liste de vocabulaire à la fin.`; break;
      default: prompt = `Agis comme un expert pédagogique Ecolin. Aide-moi avec ${subject} concernant la fonctionnalité : ${feature}. Sois concis et utile.`; break;
    }

    if (extraContext) {
        prompt += `\nContexte supplémentaire fourni par l'utilisateur: ${extraContext}`;
    }

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || getFallbackContent(feature, subject);

  } catch (error: any) {
    console.warn("Passage en mode Simulation (Fallback).", error);
    await simulateDelay();
    return getFallbackContent(feature, subject);
  }
};

export const chatWithEcolin = async (history: ChatMessage[], newMessage: string): Promise<string> => {
    // Réponses simulées pour le Chat
    const simulateChatResponse = (msg: string) => {
        const lower = msg.toLowerCase();
        if (lower.includes('bonjour') || lower.includes('salut')) return "Salut ! Prêt à apprendre quelque chose de nouveau aujourd'hui chez Ecolin ?";
        if (lower.includes('prix') || lower.includes('coût')) return "Nos prix commencent à 0€ pour les essais de 15min ! Sinon, l'abonnement Premium est à 11,99€/mois.";
        if (lower.includes('espagnol')) return "L'espagnol est une super langue ! Voulez-vous réserver un cours d'essai ?";
        if (lower.includes('informatique')) return "On peut vous apprendre à coder en Python, JS ou HTML. Intéressé ?";
        return "C'est intéressant ! Dites-m'en plus ou demandez-moi de vous aider à choisir un cours.";
    };

    if (!process.env.API_KEY) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        return simulateChatResponse(newMessage);
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const chat = ai.chats.create({
            model: MODEL_NAME,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
            }
        });

        const result = await chat.sendMessage({ message: newMessage });
        return result.text || simulateChatResponse(newMessage);
    } catch (error) {
        console.error("Chat error:", error);
        return simulateChatResponse(newMessage);
    }
}