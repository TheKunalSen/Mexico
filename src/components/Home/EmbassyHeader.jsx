import React, { useState, useEffect, useRef } from "react";
import { Search, Send, Plus, Minus, Menu, X, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { useLang } from "../../context/LangContext";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        skipMain: "Skip to main content",
        screenReader: "Screen Reader Access",
        textSize: "Text Size",
        embassyHindi: "भारत का दूतावास, मेक्सिको सिटी",
        embassyEng: "Embassy of India Mexico City",
        highComm: "High Commission of India to Belize",
        home: "Home",
        embassy: "Embassy",
        bilateral: "Bilateral Relations",
        indianAssoc: "Indian Association of Mexico",
        visaPass: "Visa, Passport & Consular",
        commercial: "Commercial",
        culture: "Culture",
        media: "Media Centre",
        tenders: "Tenders",
        indmex: "IndMex",
        imrc: "IMRC",
        itec: "ITEC/Education",
        contact: "Contact Us",
        work: "Work with Us",
        search: "Ask anything about India-Mexico services...",
        searchMobile: "Search...",
        menu: "Menu",
        accessibility: "Accessibility",
        fontSize: "Font Size",
        theme: "Theme",
      },
    },
    es: {
      translation: {
        skipMain: "Saltar al contenido principal",
        screenReader: "Acceso para lectores de pantalla",
        textSize: "Tamaño del texto",
        embassyHindi: "भारत का दूतावास, मेक्सिको सिटी",
        embassyEng: "Embajada de India Ciudad de México",
        highComm: "Alta Comisión de India en Belice",
        home: "Inicio",
        embassy: "Embajada",
        bilateral: "Relaciones Bilaterales",
        indianAssoc: "Asociación India de México",
        visaPass: "Visa, Pasaporte y Consular",
        commercial: "Comercial",
        culture: "Cultura",
        media: "Centro de Medios",
        tenders: "Licitaciones",
        indmex: "IndMex",
        imrc: "IMRC",
        itec: "ITEC/Educación",
        contact: "Contáctenos",
        work: "Trabaja con nosotros",
        search: "Pregunte cualquier cosa sobre los servicios India-México...",
        searchMobile: "Buscar...",
        menu: "Menú",
        accessibility: "Accesibilidad",
        fontSize: "Tamaño de fuente",
        theme: "Tema",
      },
    },
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default function EmbassyHeader() {
  const { lang, setLang, t } = useLang();
  const [searchText, setSearchText] = useState("");
  const [fontSize, setFontSize] = useState(16);
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const menuRef = useRef(null);
  const firstMenuItemRef = useRef(null);

  // Font size adjustment
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "unset";
    if (menuOpen && firstMenuItemRef.current) {
      firstMenuItemRef.current.focus();
    }
  }, [menuOpen]);

  // Keyboard close (Esc)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const changeLang = (lng) => {
    setLang(lng);
    setLangOpen(false);
  };

  const navItemsTop = [
    "home",
    "embassy",
    "bilateral",
    "indianAssoc",
    "visaPass",
    "commercial",
  ];

  const navItemsBottom = [
    "culture",
    "media",
    "tenders",
    "indmex",
    "imrc",
    "itec",
    "contact",
    "work",
  ];

  return (
    <header className="w-full" role="banner">
      {/* Top Utility Bar */}
      <div
        className="bg-[#002B5B] text-white px-4 md:px-6 py-2 flex items-center justify-between"
        style={{ fontSize: "0.75rem" }}
      >
        <div className="flex items-center gap-2 md:gap-6">
          <span className="hidden sm:inline">26 Sept 2025 | Fri</span>
          <div className="flex items-center gap-2">
            <span className="w-4 h-3 md:w-5 md:h-3.5 bg-gradient-to-b from-orange-500 via-white to-green-600"></span>
            <span className="hidden sm:inline">PM</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline">05:06:21</span>
            <span className="w-4 h-3 md:w-5 md:h-3.5 bg-gradient-to-r from-green-600 via-white to-red-600"></span>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <a
            href="#main"
            className="hover:underline hidden md:inline focus:outline-none focus:ring-2 focus:ring-white"
          >
            {t("skipMain")}
          </a>
          <span className="text-gray-400 hidden md:inline">|</span>
          <a
            href="#"
            className="hover:underline hidden lg:inline focus:outline-none focus:ring-2 focus:ring-white"
          >
            {t("screenReader")}
          </a>
          <span className="text-gray-400 hidden lg:inline">|</span>

          {/* Font size control */}
          <div className="flex items-center gap-1 md:gap-2">
            <span className="hidden md:inline">{t("textSize")}</span>
            <Minus
              size={14}
              className="cursor-pointer hover:text-gray-300"
              onClick={() => setFontSize(Math.max(12, fontSize - 2))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setFontSize(Math.max(12, fontSize - 2))}
            />
            <Plus
              size={14}
              className="cursor-pointer hover:text-gray-300"
              onClick={() => setFontSize(Math.min(20, fontSize + 2))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setFontSize(Math.min(20, fontSize + 2))}
            />
          </div>

          <span className="text-gray-400 hidden md:inline">|</span>

          {/* Theme toggle */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsDark(false)}
              className={`w-3 h-3 md:w-4 md:h-4 ${
                !isDark ? "bg-white" : "bg-gray-600"
              }`}
              aria-label="Light theme"
            ></button>
            <button
              onClick={() => setIsDark(true)}
              className={`w-3 h-3 md:w-4 md:h-4 ${
                isDark ? "bg-gray-800" : "bg-white border border-gray-400"
              }`}
              aria-label="Dark theme"
            ></button>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white shadow-sm" role="navigation">
        <div className="px-4 md:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Left Logo */}
            <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png"
                alt="Indian Emblem"
                className="h-12 w-12 md:h-20 md:w-20"
              />
              <div>
                <div className="text-[#002B5B] text-sm md:text-lg font-semibold">
                  {t("embassyHindi")}
                </div>
                <div className="text-[#002B5B] text-xs md:text-base font-medium">
                  {t("embassyEng")}
                </div>
                <div className="text-[#002B5B] text-xs md:text-sm font-medium hidden sm:block">
                  {t("highComm")}
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden text-[#002B5B] p-2 focus:ring-2 focus:ring-[#002B5B]"
              aria-label="Open menu"
            >
              <Menu size={28} />
            </button>

            {/* Desktop Nav */}
            <div className="hidden lg:flex flex-1 flex-col items-end gap-3">
              {/* Top Row */}
              <nav aria-label="Primary navigation">
                <ul className="flex flex-wrap items-center gap-6 text-sm justify-end">
                  {navItemsTop.map((item, i) => (
                    <li key={i}>
                      <button
                        className={`${
                          i === 0
                            ? "text-blue-600 font-medium"
                            : "text-gray-700 hover:text-blue-600"
                        } focus:outline-none focus:ring-2 focus:ring-blue-600 rounded`}
                      >
                        {t(item)}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Bottom Row */}
              <nav aria-label="Secondary navigation">
                <ul className="flex flex-wrap items-center gap-6 text-sm justify-end">
                  {navItemsBottom.map((item, i) => (
                    <li key={i}>
                      <button className="text-gray-700 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 rounded">
                        {t(item)}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Language & Search */}
              <div className="flex items-center gap-3 mt-1">
                {/* Language Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setLangOpen(!langOpen)}
                    className="bg-black text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1 hover:bg-gray-800 focus:ring-2 focus:ring-blue-600 rounded"
                    aria-haspopup="listbox"
                    aria-expanded={langOpen}
                  >
                    <Globe size={14} /> {lang.toUpperCase()}
                  </button>
                  {langOpen && (
                    <div
                      className="absolute top-full mt-1 bg-white border border-gray-300 shadow-lg rounded z-50 w-32"
                      role="listbox"
                    >
                      <button
                        onClick={() => changeLang("en")}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm focus:bg-gray-200"
                      >
                        English
                      </button>
                      <button
                        onClick={() => changeLang("es")}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm focus:bg-gray-200"
                      >
                        Español
                      </button>
                    </div>
                  )}
                </div>

                {/* Search */}
                <div className="flex items-center gap-2">
                  <Search size={20} className="text-gray-600" />
                  <div className="relative">
                    <input
                      type="text"
                      placeholder={t("search")}
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                      className="w-96 pl-4 pr-12 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    <button
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#002B5B] text-white p-1.5 rounded focus:ring-2 focus:ring-white"
                      aria-label="Search"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="lg:hidden mt-4">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600"
              />
              <input
                type="text"
                placeholder={t("searchMobile")}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full pl-10 pr-12 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#002B5B] text-white p-1.5 rounded focus:ring-2 focus:ring-white"
                aria-label="Search"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setMenuOpen(false)}
          ></div>
          <div
            ref={menuRef}
            className="fixed top-0 right-0 h-full w-80 bg-[#002B5B] shadow-2xl z-50 overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <div className="text-white text-xl font-semibold">
                  {t("menu")}
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="text-white hover:text-gray-300 focus:ring-2 focus:ring-white rounded"
                  aria-label="Close menu"
                >
                  <X size={28} />
                </button>
              </div>

              {/* Nav Items */}
              <nav className="space-y-1" role="navigation">
                {[...navItemsTop, ...navItemsBottom].map((item, i) => (
                  <button
                    key={i}
                    ref={i === 0 ? firstMenuItemRef : null}
                    onClick={() => setMenuOpen(false)}
                    className={`block w-full text-left text-white px-4 py-3 rounded hover:bg-[#003d7a] focus:bg-[#004b99] ${
                      i === 0 ? "bg-blue-600 font-semibold" : ""
                    }`}
                  >
                    {t(item)}
                  </button>
                ))}
              </nav>

              {/* Accessibility */}
              <div className="mt-8 pt-8 border-t border-white/20">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-white text-sm font-semibold mb-3">
                    {t("accessibility")}
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white text-sm">
                      {t("fontSize")}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setFontSize(Math.max(12, fontSize - 2))
                        }
                        className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded text-sm"
                      >
                        A
                      </button>
                      <button
                        onClick={() =>
                          setFontSize(Math.min(20, fontSize + 2))
                        }
                        className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded"
                      >
                        A
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white text-sm">{t("theme")}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setIsDark(false)}
                        className={`w-8 h-8 rounded ${
                          !isDark ? "bg-white" : "bg-gray-600"
                        }`}
                      ></button>
                      <button
                        onClick={() => setIsDark(true)}
                        className={`w-8 h-8 rounded ${
                          isDark
                            ? "bg-gray-800"
                            : "bg-white/20 border-2 border-white"
                        }`}
                      ></button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm">Language</span>
                    <select
                      onChange={(e) => changeLang(e.target.value)}
                      value={lang}
                      className="bg-white/20 text-white px-3 py-1.5 rounded text-sm border border-white/30"
                    >
                      <option value="en" className="bg-[#002B5B]">
                        English
                      </option>
                      <option value="es" className="bg-[#002B5B]">
                        Español
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
