import Footer from "../components/Footer";
import AccordionSections from "../components/Home/AccordionSections";
import Ambassador from "../components/Home/Ambassador";
import EmbassyHeader from "../components/Home/EmbassyHeader";
import EmbassySocialMedia from "../components/Home/EmbassySocialMedia";
import EventsGallery from "../components/Home/EventsGallery";
import Initiatives from "../components/Home/Initiatives";
import News from "../components/Home/News";
import OverlappingCarousel from "../components/Home/OverlappingCarousel";
import PressRelease from "../components/Home/PressRelease";
import Sponsors from "../components/Home/Sponsors";
import Welcome from "../components/Home/Welcome";
import { useTheme } from "../hooks/useTheme";
import React, { useEffect, useRef, useState } from "react";
import img from "../assets/bot.png";
// import '../index.css';
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import { useLang } from "../context/LangContext";
import { X, Send, Image, ArrowRight } from 'lucide-react';

const HomePage = () => {
  const { t } = useLang();
  const { theme } = useTheme();
  const [timeoutId, setTimeoutId] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ id: 1, type: 'bot', text: "Hi! I'm here to help with visas, passports, and consular services." }]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const refs = {
    header: useRef(null),
    hero: useRef(null),
    welcome: useRef(null),
    news: useRef(null),
    events: useRef(null),
    initiatives: useRef(null),
    press: useRef(null),
    sponsors: useRef(null),
    footer: useRef(null),
  };

  const speak = (text) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-IN";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };

  const commandActions = [
    { keys: ["header"], ref: refs.header, message: "Now showing the header section" },
    { keys: ["hero", "carousel", "main"], ref: refs.hero, message: "Now showing the hero section" },
    { keys: ["welcome"], ref: refs.welcome, message: "Now showing the welcome section" },
    { keys: ["news"], ref: refs.news, message: "Now showing the news section" },
    { keys: ["events", "event"], ref: refs.events, message: "Now showing the events gallery" },
    { keys: ["initiatives", "initiative"], ref: refs.initiatives, message: "Now showing the initiatives section" },
    { keys: ["press", "release"], ref: refs.press, message: "Now showing the press release section" },
    { keys: ["sponsors", "sponsor"], ref: refs.sponsors, message: "Now showing the sponsors section" },
    { keys: ["footer", "bottom"], ref: refs.footer, message: "Now showing the footer section" },
  ];

  const { transcript, listening, resetTranscript } = useSpeechRecognition();

  useEffect(() => {
    if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
      alert("Your browser does not support speech recognition. Please use Chrome or Edge.");
    }
  }, []);

  // 🎧 Handle recognized speech (after short delay)
  useEffect(() => {
    if (!transcript || transcript.trim() === "") return;

    if (timeoutId) clearTimeout(timeoutId);

    // Wait 1 second after user stops talking before processing
    const newTimeout = setTimeout(() => {
      const lowerText = transcript.toLowerCase();
      const matched = commandActions.find((action) =>
        action.keys.some((key) => lowerText.includes(key))
      );

      if (matched && matched.ref.current) {
        matched.ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
        speak(matched.message);
      } else {
        speak("Sorry, I didn’t understand that. Please try again.");
      }

      SpeechRecognition.stopListening();
    }, 1000); // 👈 waits 1s after last speech

    setTimeoutId(newTimeout);
  }, [transcript]);

  const startListening = () => {
    resetTranscript();
    if (timeoutId) clearTimeout(timeoutId);
    SpeechRecognition.startListening({
      continuous: true, // keeps mic open during your phrase
      language: "en-IN",
    });
  };

  const stopListening = () => {
    if (timeoutId) clearTimeout(timeoutId);
    SpeechRecognition.stopListening();
  };

  const quickOptions = [
    { id: 1, label: 'Passport & OCI', description: 'Get guidance on passport renewal, OCI cards, and required documents.' },
    { id: 2, label: 'Visa & Travel', description: 'Find visa types, application steps, and travel requirements to India.' },
    { id: 3, label: 'Consular Services', description: 'Learn about attestation, registration, and other citizen services.' },
    { id: 4, label: 'Emergencies & Alerts', description: 'Quick access to emergency contacts and urgent embassy advisories.' }
  ];

  const botResponses = { 'passport': 'For passport services, you can apply for new passports, renewals, or re-issue. Required documents include your current passport, photographs, and proof of address. Visit our consular section for detailed requirements.', 'visa': 'India offers various visa types including tourist, business, medical, and e-visa. Processing time varies by type. Please visit our visa section or the Indian government\'s e-visa portal for specific requirements.', 'oci': 'Overseas Citizenship of India (OCI) is available for foreign citizens of Indian origin. You\'ll need proof of Indian origin, current citizenship documents, and photographs. OCI provides lifelong visa-free travel to India.', 'emergency': 'For emergencies, contact our 24/7 helpline at +52-XXX-XXX-XXXX. For immediate assistance with lost passports, accidents, or legal issues, visit the embassy during working hours or call our emergency number.', 'attestation': 'Document attestation services are available for educational certificates, commercial documents, and personal documents. Please bring original documents and photocopies. Processing typically takes 3-5 business days.', 'default': 'Thank you for your question. For specific inquiries, please select from the quick options above or contact our consular section directly. Our staff is available Monday-Friday, 9:00 AM - 5:00 PM.' };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let response = botResponses.default;

      for (const [key, value] of Object.entries(botResponses)) {
        if (lowerInput.includes(key)) {
          response = value;
          break;
        }
      }

      const botMessage = { id: Date.now() + 1, type: 'bot', text: response };
      setMessages(prev => [...prev, botMessage]);
    }, 800);

    setInput('');
  };

  const handleQuickOption = (option) => {
    const userMessage = { id: Date.now(), type: 'user', text: option.label };
    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      const botMessage = { id: Date.now() + 1, type: 'bot', text: option.description };
      setMessages(prev => [...prev, botMessage]);
    }, 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    if (e.key === 'Escape' && isOpen) {
      setIsOpen(false);
    }
  };



  return (
    <div className="text-[var(--textcolor)] bg-[var(--bgcolor)] relative">
      <button onClick={handleToggle} className="fixed bottom-8 right-8 z-50 bg-[#1C2B78] rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-300" aria-label={isOpen ? 'Close Embassy Assistant' : 'Open Embassy Assistant'} aria-expanded={isOpen}>
        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 via-white to-green-500 rounded-full flex items-center justify-center">
          <span className="text-2xl font-bold text-blue-900" aria-hidden="true">🤖</span>
        </div>
      </button>
      <div className="flex flex-col w-full justify-center align-middle items-center">
        <div ref={refs.header} className="header w-full">
          <EmbassyHeader />
        </div>
        <div ref={refs.hero} className="herosection w-full">
          <OverlappingCarousel />
        </div>
        <div ref={refs.welcome} className="welcome w-full">
          <Welcome />
        </div>
        <div ref={refs.news} className="news w-full">
          <News />
        </div>
        <div ref={refs.ambassador} className="ambassador w-full" id="ambassador">
          <Ambassador />
        </div>
        <div ref={refs.events} className="events-gallery w-full">
          <EventsGallery />
        </div>
        <div ref={refs.initiatives} className="initiatives w-full">
          <Initiatives />
        </div>
        <div ref={refs.press} className="press-release w-full">
          <PressRelease />
        </div>
        <div ref={refs.social} className="press-release w-full">
          <EmbassySocialMedia />
        </div>
        <div ref={refs.sponsors} className="sponsors w-full">
          <Sponsors />
        </div>
        <div ref={refs.footer} className="footer w-full">
          <Footer />
        </div>
      </div>

      <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start">
        <button
          onClick={() => (listening ? stopListening() : startListening())}
          className={`px-4 py-2 rounded-full shadow-lg text-white font-medium transition-all 
            ${listening
              ? "bg-red-600 animate-pulse"
              : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          🎙️ {listening ? "Listening..." : "Speak to Navigate"}
        </button>

        {transcript && (
          <p className="mt-2 text-xs text-gray-700 bg-white/80 px-3 py-1 rounded-md shadow">
            Heard: {transcript}
          </p>
        )}
      </div>


      {isOpen && (
        <aside className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 md:right-8 w-[calc(100vw-2rem)] sm:w-[28rem] md:w-96 h-[calc(100vh-10rem)] sm:h-[600px] max-h-[calc(100vh-10rem)] bg-white rounded-2xl shadow-2xl z-50 flex flex-col border-4 border-[#1C2B78]" role="dialog" aria-label="Embassy Assistant Chat" aria-modal="true">
          <header className="bg-[#1C2B78] text-white p-3 sm:p-4 rounded-t-xl flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-500 via-white to-green-500 rounded-full flex items-center justify-center flex-shrink-0" role="img" aria-label="Embassy bot avatar">
                <span className="text-base sm:text-xl" aria-hidden="true">🤖</span>
              </div>
              <div className="min-w-0">
                <h2 className="font-bold text-sm sm:text-lg truncate">Embassy Assistant</h2>
                <p className="text-[10px] sm:text-xs text-blue-200 truncate">Indian Embassy, Mexico City</p>
              </div>
            </div>
            <button onClick={handleToggle} className="hover:bg-white/20 rounded-full p-1.5 sm:p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-white flex-shrink-0" aria-label="Close chat">
              <X size={18} className="sm:w-5 sm:h-5" aria-hidden="true" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-gradient-to-br from-blue-50 to-indigo-50" role="log" aria-live="polite" aria-atomic="false">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] sm:max-w-[80%] rounded-2xl px-3 sm:px-4 py-2 sm:py-3 ${msg.type === 'user' ? 'bg-[#1C2B78] text-white' : 'bg-white text-gray-800 shadow-md'}`}>
                  <p className="text-xs sm:text-sm leading-relaxed break-words">{msg.text}</p>
                </div>
              </div>
            ))}
            
            {messages.length === 1 && (
              <nav className="space-y-2 sm:space-y-3 mt-4 sm:mt-6" aria-label="Quick service options">
                {quickOptions.map((option) => (
                  <button key={option.id} onClick={() => handleQuickOption(option)} className="w-full bg-white rounded-xl p-3 sm:p-4 shadow-md hover:shadow-lg active:scale-98 transition-all duration-300 text-left group focus:outline-none focus:ring-2 focus:ring-blue-500" aria-label={`Select ${option.label}`}>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 mb-1 text-xs sm:text-sm truncate">{option.label}</h3>
                        <p className="text-[10px] sm:text-xs text-gray-500 leading-relaxed line-clamp-2">{option.description}</p>
                      </div>
                      <ArrowRight size={16} className="text-gray-400 group-hover:text-[#1C2B78] group-hover:translate-x-1 transition-all flex-shrink-0 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
                    </div>
                  </button>
                ))}
              </nav>
            )}
            <div ref={messagesEndRef} />
          </div>

          <footer className="p-3 sm:p-4 border-t bg-white rounded-b-xl flex-shrink-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <label htmlFor="chat-input" className="sr-only">Type your message</label>
              <input ref={inputRef} id="chat-input" type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} placeholder="Ask me anything..." className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm min-w-0" aria-label="Chat message input" />
              <button type="button" className="p-2 sm:p-3 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 flex-shrink-0" aria-label="Attach image">
                <Image size={18} className="sm:w-5 sm:h-5" aria-hidden="true" />
              </button>
              <button onClick={handleSend} type="button" className="bg-[#1C2B78] text-white p-2 sm:p-3 rounded-full hover:bg-[#152056] transition-colors shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 flex-shrink-0" aria-label="Send message">
                <Send size={18} className="sm:w-5 sm:h-5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-center text-[10px] sm:text-xs text-gray-500 mt-2">• Publications</p>
          </footer>
        </aside>
      )}

      {isOpen && <div onClick={handleToggle} className="fixed inset-0 bg-black/20 z-40" aria-hidden="true" />}

    </div>
  );
};

export default HomePage;
