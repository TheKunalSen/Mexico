import React, { useState, useEffect, useRef } from "react";
import { Search, Send, Plus, Minus, Menu, X, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { useLang } from "../../context/LangContext";
import { useTheme } from "../../hooks/useTheme";
import gov from "../../assets/Home/gov.png";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: { skipMain: "Skip to main content", screenReader: "Screen Reader Access", textSize: "Text Size", embassyHindi: "भारत का दूतावास, मेक्सिको सिटी", embassyEng: "Embassy of India Mexico City", highComm: "High Commission of India to Belize", home: "Home", embassy: "Embassy", bilateral: "Bilateral Relations", indianAssoc: "Indian Association of Mexico", visaPass: "Visa, Passport & Consular", commercial: "Commercial", culture: "Culture", media: "Media Centre", tenders: "Tenders", indmex: "IndMex", imrc: "IMRC", itec: "ITEC/Education", contact: "Contact Us", work: "Work with Us", search: "Ask anything about India-Mexico services...", searchMobile: "Search...", menu: "Menu", accessibility: "Accessibility", fontSize: "Font Size", theme: "Theme", closeMenu: "Close menu", openMenu: "Open menu", lightTheme: "Light theme", darkTheme: "Dark theme", decreaseFontSize: "Decrease font size", increaseFontSize: "Increase font size", languageSelector: "Select language", currentLanguage: "Current language", searchButton: "Search" } },
    es: { translation: { skipMain: "Saltar al contenido principal", screenReader: "Acceso para lectores de pantalla", textSize: "Tamaño del texto", embassyHindi: "भारत का दूतावास, मेक्सिको सिटी", embassyEng: "Embajada de India Ciudad de México", highComm: "Alta Comisión de India en Belice", home: "Inicio", embassy: "Embajada", bilateral: "Relaciones Bilaterales", indianAssoc: "Asociación India de México", visaPass: "Visa, Pasaporte y Consular", commercial: "Comercial", culture: "Cultura", media: "Centro de Medios", tenders: "Licitaciones", indmex: "IndMex", imrc: "IMRC", itec: "ITEC/Educación", contact: "Contáctenos", work: "Trabaja con nosotros", search: "Pregunte cualquier cosa sobre los servicios India-México...", searchMobile: "Buscar...", menu: "Menú", accessibility: "Accesibilidad", fontSize: "Tamaño de fuente", theme: "Tema", closeMenu: "Cerrar menú", openMenu: "Abrir menú", lightTheme: "Tema claro", darkTheme: "Tema oscuro", decreaseFontSize: "Disminuir tamaño de fuente", increaseFontSize: "Aumentar tamaño de fuente", languageSelector: "Seleccionar idioma", currentLanguage: "Idioma actual", searchButton: "Buscar" } }
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false }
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
  const menuButtonRef = useRef(null);
  const langButtonRef = useRef(null);
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);
useEffect(() => {
    setTheme(isDark ? "dark" : "light");
}, [isDark])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "unset";
    if (menuOpen && firstMenuItemRef.current) {
      firstMenuItemRef.current.focus();
    }
    return () => {
      if (!menuOpen && menuButtonRef.current) {
        menuButtonRef.current.focus();
      }
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (menuOpen) {
          setMenuOpen(false);
        }
        if (langOpen) {
          setLangOpen(false);
          langButtonRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, langOpen]);

  const changeLang = (lng) => {
    setLang(lng);
    setLangOpen(false);
    langButtonRef.current?.focus();
  };

  const handleFontDecrease = () => setFontSize(Math.max(12, fontSize - 2));
  const handleFontIncrease = () => setFontSize(Math.min(20, fontSize + 2));

  const navItemsTop = ["home", "embassy", "bilateral", "indianAssoc", "visaPass", "commercial"];
  const navItemsBottom = ["culture", "media", "tenders", "indmex", "imrc", "itec", "contact", "work"];

  return (
    <header className="w-full " role="banner">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2">{t("skipMain")}</a>

      <div className="bg-[#00428d] text-white px-4 md:px-6 py-2 flex items-center justify-between" style={{ fontSize: "0.75rem" }}>
        <div className="flex items-center gap-2 md:gap-6">
          <time dateTime="2025-09-26" className="hidden sm:inline">26 Sept 2025 | Fri</time>
          <div className="flex items-center gap-2">
            <span className="w-4 h-3 md:w-5 md:h-3.5 bg-gradient-to-b from-orange-500 via-white to-green-600" role="img" aria-label="Indian flag"></span>
            <span className="hidden sm:inline">PM</span>
          </div>
          <div className="flex items-center gap-2">
            <time className="hidden sm:inline">05:06:21</time>
            <span className="w-4 h-3 md:w-5 md:h-3.5 bg-gradient-to-r from-green-600 via-white to-red-600" role="img" aria-label="Mexican flag"></span>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <a href="#ambassador" className="hover:underline hidden lg:inline focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#002B5B] rounded">{t("skipMain")}</a>
          <span className="text-gray-400 hidden lg:inline" aria-hidden="true">|</span>

          <div className="flex items-center gap-1 md:gap-2" role="group" aria-label={t("textSize")}>
            <span className="hidden md:inline">{t("textSize")}</span>
            <button onClick={handleFontDecrease} onKeyDown={(e) => e.key === "Enter" && handleFontDecrease()} className="cursor-pointer hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-white rounded p-1" aria-label={t("decreaseFontSize")}><Minus size={14} aria-hidden="true" /></button>
            <button onClick={handleFontIncrease} onKeyDown={(e) => e.key === "Enter" && handleFontIncrease()} className="cursor-pointer hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-white rounded p-1" aria-label={t("increaseFontSize")}><Plus size={14} aria-hidden="true" /></button>
          </div>

          <span className="text-gray-400 hidden md:inline" aria-hidden="true">|</span>

          <div className="flex items-center gap-1" role="group" aria-label={t("theme")}>
            <button onClick={() => setIsDark(false)} className={`w-3 h-3 md:w-4 md:h-4 focus:outline-none focus:ring-2 focus:ring-white rounded ${!isDark ? "bg-white" : "bg-gray-600"}`} aria-label={t("lightTheme")} aria-pressed={!isDark}></button>
            <button onClick={() => setIsDark(true)} className={`w-3 h-3 md:w-4 md:h-4 focus:outline-none focus:ring-2 focus:ring-white rounded ${isDark ? "bg-gray-800" : "bg-white border border-gray-400"}`} aria-label={t("darkTheme")} aria-pressed={isDark}></button>
          </div>
        </div>
      </div>

      <div className="bg-[var(--headerbgcolor)] shadow-sm">
        <div className="px-4 md:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
              <img src={theme==="light"?"https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png":gov} alt="Indian Emblem" className="h-12 w-12 object-contain md:h-20 md:w-20" />
              <div>
                <div className="text-[var(--headerbgcolorreverse)] text-sm md:text-lg font-semibold" lang="hi">{t("embassyHindi")}</div>
                <div className="text-[var(--headerbgcolorreverse)] text-xs md:text-base font-medium">{t("embassyEng")}</div>
                <div className="text-[var(--headerbgcolorreverse)] text-xs md:text-sm font-medium hidden sm:block">{t("highComm")}</div>
              </div>
            </div>

            <button ref={menuButtonRef} onClick={() => setMenuOpen(true)} className="lg:hidden text-[#002B5B] p-2 focus:outline-none focus:ring-2 focus:ring-[#002B5B] rounded" aria-label={t("openMenu")} aria-expanded={menuOpen}><Menu size={28} aria-hidden="true" /></button>

            <div className="hidden lg:flex flex-1 flex-col items-end gap-3">
              <nav aria-label="Primary navigation">
                <ul className="flex flex-wrap items-center gap-6 text-sm justify-end">
                  {navItemsTop.map((item, i) => (
                    <li key={i}>
                      <a href={`#${item}`} className={`focus:outline-none focus:ring-2 focus:ring-blue-600 rounded px-2 py-1 ${i === 0 ? "text-blue-600 font-medium" : "text-[var(--headertextcolor)] hover:text-blue-600"}`} aria-current={i === 0 ? "page" : undefined}>{t(item)}</a>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Secondary navigation">
                <ul className="flex flex-wrap items-center gap-6 text-sm justify-end">
                  {navItemsBottom.map((item, i) => (
                    <li key={i}>
                      <a href={`#${item}`} className="text-[var(--headertextcolor)] hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 rounded px-2 py-1">{t(item)}</a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex items-center gap-3 mt-1">
                <div className="relative">
                  <button ref={langButtonRef} onClick={() => setLangOpen(!langOpen)} className="bg-black text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-600 rounded" aria-haspopup="listbox" aria-expanded={langOpen} aria-label={`${t("currentLanguage")}: ${lang === "en" ? "English" : "Español"}`}><Globe size={14} aria-hidden="true" /> {lang.toUpperCase()}</button>
                  {langOpen && (
                    <ul className="absolute top-full mt-1 bg-white border border-gray-300 shadow-lg rounded z-50 w-32" role="listbox" aria-label={t("languageSelector")}>
                      <li role="option" aria-selected={lang === "en"}><button onClick={() => changeLang("en")} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm focus:outline-none focus:bg-gray-200">English</button></li>
                      <li role="option" aria-selected={lang === "es"}><button onClick={() => changeLang("es")} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm focus:outline-none focus:bg-gray-200">Español</button></li>
                    </ul>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Search size={20} className="text-[var(--headertextcolor)]" aria-hidden="true" />
                  <form className="relative" role="search" onSubmit={(e) => e.preventDefault()}>
                    <label htmlFor="desktop-search" className="sr-only">{t("search")}</label>
                    <input id="desktop-search" type="search" placeholder={t("search")} value={searchText} onChange={(e) => setSearchText(e.target.value)} className="w-96 pl-4 pr-12 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
                    <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-[var(--headerbgcolorreverse)] text-white p-1.5 rounded focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#002B5B]" aria-label={t("searchButton")}><Send size={16} color={theme==="light"?"White":"Black"} aria-hidden="true" /></button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          <form className="lg:hidden mt-4" role="search" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <label htmlFor="mobile-search" className="sr-only">{t("searchMobile")}</label>
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" aria-hidden="true" />
              <input id="mobile-search" type="search" placeholder={t("searchMobile")} value={searchText} onChange={(e) => setSearchText(e.target.value)} className="w-full pl-10 pr-12 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-[var(--headerbgcolorreverse)] text-white p-1.5 rounded focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#002B5B]" aria-label={t("searchButton")}><Send size={16} aria-hidden="true" /></button>
            </div>
          </form>
        </div>
      </div>

      {menuOpen && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setMenuOpen(false)} aria-hidden="true"></div>
          <aside ref={menuRef} className="fixed top-0 right-0 h-full w-80 bg-[var(--headerbgcolorreverse)] shadow-2xl z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-label={t("menu")}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-white text-xl font-semibold">{t("menu")}</h2>
                <button onClick={() => setMenuOpen(false)} className="text-white hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-white rounded p-1" aria-label={t("closeMenu")}><X size={28} aria-hidden="true" /></button>
              </div>

              <nav role="navigation" aria-label="Mobile navigation">
                <ul className="space-y-1">
                  {[...navItemsTop, ...navItemsBottom].map((item, i) => (
                    <li key={i}>
                      <a href={`#${item}`} ref={i === 0 ? firstMenuItemRef : null} onClick={() => setMenuOpen(false)} className={`block w-full text-left text-white px-4 py-3 rounded hover:bg-[#003d7a] focus:outline-none focus:bg-[#004b99] focus:ring-2 focus:ring-white ${i === 0 ? "bg-blue-600 font-semibold" : ""}`} aria-current={i === 0 ? "page" : undefined}>{t(item)}</a>
                    </li>
                  ))}
                </ul>
              </nav>

              <section className="mt-8 pt-8 border-t border-white/20" aria-labelledby="mobile-accessibility-heading">
                <div className="bg-white/10 rounded-lg p-4">
                  <h3 id="mobile-accessibility-heading" className="text-white text-sm font-semibold mb-3">{t("accessibility")}</h3>

                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white text-sm">{t("fontSize")}</span>
                    <div className="flex items-center gap-2" role="group" aria-label={t("fontSize")}>
                      <button onClick={handleFontDecrease} className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded text-sm focus:outline-none focus:ring-2 focus:ring-white" aria-label={t("decreaseFontSize")}>A</button>
                      <button onClick={handleFontIncrease} className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded focus:outline-none focus:ring-2 focus:ring-white" aria-label={t("increaseFontSize")}>A</button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white text-sm">{t("theme")}</span>
                    <div className="flex items-center gap-2" role="group" aria-label={t("theme")}>
                      <button onClick={() => setIsDark(false)} className={`w-8 h-8 rounded focus:outline-none focus:ring-2 focus:ring-white ${!isDark ? "bg-white" : "bg-gray-600"}`} aria-label={t("lightTheme")} aria-pressed={!isDark}></button>
                      <button onClick={() => setIsDark(true)} className={`w-8 h-8 rounded focus:outline-none focus:ring-2 focus:ring-white ${isDark ? "bg-gray-800" : "bg-white/20 border-2 border-white"}`} aria-label={t("darkTheme")} aria-pressed={isDark}></button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label htmlFor="mobile-language-select" className="text-white text-sm">Language</label>
                    <select id="mobile-language-select" onChange={(e) => changeLang(e.target.value)} value={lang} className="bg-white/20 text-white px-3 py-1.5 rounded text-sm border border-white/30 focus:outline-none focus:ring-2 focus:ring-white" aria-label={t("languageSelector")}>
                      <option value="en" className="bg-[#002B5B]">English</option>
                      <option value="es" className="bg-[#002B5B]">Español</option>
                    </select>
                  </div>
                </div>
              </section>
            </div>
          </aside>
        </>
      )}
    </header>
  );
}