import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, Mic, Volume2, MicOff } from 'lucide-react';
import { chatWithEcolin } from '../services/geminiService';
import { ChatMessage } from '../types';

export const EcolinChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Bonjour ! Je suis l'IA d'Ecolin. Comment puis-je vous aider à choisir votre cours aujourd'hui ?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false); // For Voice Mode
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Handle Speech Output (Text-to-Speech)
  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'fr-FR';
      utterance.rate = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const responseText = await chatWithEcolin(messages, input);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsTyping(false);
    
    // Auto speak response if microphone was used
    if (isListening) {
        speak(responseText);
        setIsListening(false); // Reset mic state after turn
    }
  };

  const toggleMic = () => {
      if (isListening) {
          setIsListening(false);
          // Stop any ongoing speech synthesis if mic is turned off
          if ('speechSynthesis' in window) {
              window.speechSynthesis.cancel();
          }
      } else {
          setIsListening(true);
          // Simulate listening delay then putting text in input
          // In a real app, you'd use Web Speech API here
          setTimeout(() => {
              setInput("Je voudrais réserver un cours d'espagnol pour débutant.");
          }, 2000);
      }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-80 md:w-96 bg-neutral-800 rounded-2xl shadow-2xl border border-indigo-900 overflow-hidden animate-slide-up flex flex-col h-[500px]">
          {/* Header */}
          <div className="bg-indigo-700 p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-bold">Ecolin IA</h3>
                <p className="text-xs text-indigo-100 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> En ligne
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded transition">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-neutral-900 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-sm relative group ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-br-none' 
                    : 'bg-neutral-700 text-neutral-50 border border-neutral-600 rounded-bl-none'
                }`}>
                  {msg.text}
                  {msg.role === 'model' && (
                      <button onClick={() => speak(msg.text)} className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-neutral-400 hover:text-indigo-400 p-1">
                          <Volume2 size={16} />
                      </button>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-neutral-700 text-neutral-400 p-3 rounded-2xl rounded-bl-none text-xs animate-pulse">
                  Ecolin écrit...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Voice Indicator */}
          {isListening && (
              <div className="bg-red-900/30 text-red-300 px-4 py-2 text-xs font-bold flex items-center justify-center gap-2 animate-pulse border-t border-red-900/50">
                  <Mic size={12} /> J'écoute... Parlez maintenant.
              </div>
          )}

          {/* Input */}
          <div className="p-3 bg-neutral-800 border-t border-neutral-700 flex gap-2 items-center">
            <button 
                onClick={toggleMic}
                className={`p-2 rounded-full transition-colors ${isListening ? 'bg-red-900/50 text-red-300' : 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'}`}
                title="Parler à l'IA"
            >
                {isListening ? <MicOff size={18}/> : <Mic size={18}/>}
            </button>

            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? "Écoute en cours..." : "Posez une question..."}
              className="flex-1 bg-neutral-700 border-0 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-neutral-50"
              disabled={isListening}
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 disabled:opacity-50 transition"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-all hover:scale-105"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        {!isOpen && <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-medium whitespace-nowrap">Discuter avec l'IA</span>}
      </button>
    </div>
  );
};