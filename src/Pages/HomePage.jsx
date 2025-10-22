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
// import '../index.css';
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

const HomePage = () => {
const { theme } = useTheme();
  const [timeoutId, setTimeoutId] = useState(null);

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
    { keys: ["events","event"], ref: refs.events, message: "Now showing the events gallery" },
    { keys: ["initiatives","initiative"], ref: refs.initiatives, message: "Now showing the initiatives section" },
    { keys: ["press", "release"], ref: refs.press, message: "Now showing the press release section" },
    { keys: ["sponsors","sponsor"], ref: refs.sponsors, message: "Now showing the sponsors section" },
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
  return (
    <div className="text-[var(--textcolor)] bg-[var(--bgcolor)] relative">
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
            ${
              listening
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
    </div>
  );
};

export default HomePage;
