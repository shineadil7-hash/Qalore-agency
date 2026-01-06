
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, ExternalLink } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const WHATSAPP_NUMBER = "+971545895200";
const WHATSAPP_LINK = `https://wa.me/971545895200?text=Hello%20Qalore%20Team,%20I'm%20interested%20in%20starting%20a%20project!`;

interface Message {
  role: 'user' | 'model';
  text: string;
  showWhatsAppButton?: boolean;
}

const WhatsAppChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: `Hi there! 👋 I'm your Qalore AI assistant. How can I help you build your digital future today?`,
      showWhatsAppButton: true
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      // Create a new GoogleGenAI instance right before making an API call to ensure it always uses the most up-to-date API key.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are a helpful, professional, and slightly futuristic AI assistant for Qalore, a high-end software agency. 
          Your goal is to assist users with project ideas, explain Qalore's services (Web, App, AI Automation), and encourage them to book a call.
          Always be polite and high-end in your tone.
          If the user wants to talk to a human, asks for pricing, or needs specific technical details, tell them they can chat with the team directly on WhatsApp.`,
        },
      });

      const response = await chat.sendMessage({ message: userMessage });
      // Access .text property directly as per guidelines.
      const text = response.text || "I'm having trouble connecting. Please try again or WhatsApp us!";
      
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: text,
        showWhatsAppButton: true // Set to true to always provide the path to human contact
      }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: "Sorry, I'm offline for a moment. You can always reach us directly via WhatsApp.",
        showWhatsAppButton: true
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[1000] flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[350px] sm:w-[400px] h-[550px] bg-[#0d0d0d] border border-white/10 rounded-[2.5rem] shadow-2xl flex flex-col mb-4 overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-[#111111] p-5 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg relative">
                <MessageSquare size={20} fill="currentColor" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] border-2 border-[#111111] rounded-full"></div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-white tracking-tight">Qalore Concierge</h4>
                <p className="text-[9px] text-[#25D366] font-black uppercase tracking-[0.2em]">AI Powered • Online</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-gray-500">
              <button onClick={() => setIsOpen(false)} className="hover:text-white transition-colors bg-white/5 p-2 rounded-full">
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-5 space-y-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-5"
            style={{ scrollBehavior: 'smooth' }}
          >
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div 
                  className={`max-w-[85%] p-4 rounded-[1.5rem] text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-[#00df82] text-black font-bold rounded-tr-none' 
                      : 'bg-[#1a1a1a] text-gray-300 rounded-tl-none border border-white/5'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
                
                {msg.role === 'model' && msg.showWhatsAppButton && (
                  <button 
                    onClick={() => window.open(WHATSAPP_LINK, '_blank')}
                    className="mt-3 flex items-center space-x-2 bg-[#25D366] text-white px-4 py-2.5 rounded-full text-xs font-black uppercase tracking-tighter hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#25D366]/20"
                  >
                    <MessageSquare size={14} fill="currentColor" />
                    <span>Contact us on WhatsApp</span>
                    <ExternalLink size={12} />
                  </button>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[#1a1a1a] p-4 rounded-[1.5rem] rounded-tl-none border border-white/5 flex space-x-1.5">
                  <div className="w-1.5 h-1.5 bg-[#00df82] rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-[#00df82] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-[#00df82] rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-5 bg-[#111111] border-t border-white/5">
            <div className="flex items-center space-x-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about your project..."
                className="flex-1 bg-black border border-white/10 rounded-full px-6 py-4 text-sm focus:outline-none focus:border-[#25D366] transition-all placeholder:text-gray-600"
              />
              <button 
                onClick={handleSend}
                className="w-12 h-12 bg-[#00df82] rounded-full flex items-center justify-center text-black hover:scale-105 active:scale-90 transition-all shadow-lg shadow-[#00df82]/20"
              >
                <Send size={20} />
              </button>
            </div>
            <div className="mt-4 flex flex-col items-center space-y-1">
               <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest opacity-60">
                 Instant Support
               </p>
               <p className="text-[10px] text-[#25D366] font-black uppercase tracking-widest">
                 {WHATSAPP_NUMBER}
               </p>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group ${
          isOpen ? 'bg-white text-black' : 'bg-[#25D366] text-white green-glow shadow-[#25D366]/40'
        }`}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} className="group-hover:rotate-12 transition-transform" fill="currentColor" />}
      </button>
    </div>
  );
};

export default WhatsAppChat;
