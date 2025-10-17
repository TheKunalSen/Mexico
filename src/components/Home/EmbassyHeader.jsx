import React, { useState, useEffect } from 'react';
import { Search, Send, Plus, Minus, Menu, X } from 'lucide-react';

export default function EmbassyHeader() {
  const [searchText, setSearchText] = useState('');
  const [fontSize, setFontSize] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('fontSize') : null;
    return saved ? parseInt(saved) : 16;
  });
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
    localStorage.setItem('fontSize', fontSize.toString());
  }, [fontSize]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [menuOpen]);

  return (
    <div className="w-full">
      {/* Top Navy Bar */}
      <div className="bg-[#002B5B] text-white px-4 md:px-6 py-2 flex items-center justify-between" style={{fontSize: '0.75rem'}}>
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
          <a href="#main" className="hover:underline hidden md:inline">Skip to main content</a>
          <span className="text-gray-400 hidden md:inline">|</span>
          <a href="#" className="hover:underline hidden lg:inline">Screen Reader Access</a>
          <span className="text-gray-400 hidden lg:inline">|</span>
          <div className="flex items-center gap-1 md:gap-2">
            <span className="hidden md:inline">Text Size</span>
            <Minus size={14} className="cursor-pointer hover:text-gray-300" onClick={() => setFontSize(Math.max(12, fontSize - 2))} />
            <button onClick={() => setFontSize(Math.max(12, fontSize - 2))} className="hover:text-gray-300 hidden sm:inline">A</button>
            {/* <span className="text-gray-400 hidden md:inline">—</span> */}
            <button onClick={() => setFontSize(Math.min(20, fontSize + 2))} className="hover:text-gray-300 hidden sm:inline" style={{fontSize: '1.125rem'}}>A</button>
            <Plus size={14} className="cursor-pointer hover:text-gray-300" onClick={() => setFontSize(Math.min(20, fontSize + 2))} />
          </div>
          <span className="text-gray-400 hidden md:inline">|</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setIsDark(false)} className={`w-3 h-3 md:w-4 md:h-4 ${!isDark ? 'bg-white' : 'bg-gray-600'}`}></button>
            <button onClick={() => setIsDark(true)} className={`w-3 h-3 md:w-4 md:h-4 ${isDark ? 'bg-gray-800' : 'bg-white border border-gray-400'}`}></button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white shadow-sm">
        <div className="px-4 md:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Left: Logo and Text */}
            <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png" alt="Indian Emblem" className="h-12 w-12 md:h-20 md:w-20" />
              <div>
                <div className="text-[#002B5B] text-sm md:text-lg font-semibold mb-0.5 md:mb-1">भारत का दूतावास, मेक्सिको सिटी</div>
                <div className="text-[#002B5B] text-xs md:text-base font-medium">Embassy of India Mexico City</div>
                <div className="text-[#002B5B] text-xs md:text-sm font-medium mt-0.5 hidden sm:block">High Commission of India to Belize</div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMenuOpen(true)} className="lg:hidden text-[#002B5B] p-2">
              <Menu size={28} />
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex flex-1 flex-col items-end gap-3">
              <nav>
                <ul className="flex flex-wrap items-center gap-6 text-sm justify-end">
                  <li className="text-blue-600 font-medium cursor-pointer hover:text-blue-700">Home</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">Embassy</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">Bilateral Relations</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">Indian Association of Mexico</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">Visa, Passport & Consular</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">Commercial</li>
                </ul>
              </nav>
              <nav>
                <ul className="flex flex-wrap items-center gap-6 text-sm justify-end">
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">Culture</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">Media Centre</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">Tenders</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">IndMex</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">IMRC</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">ITEC/Education</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">Contact Us</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">Work with Us</li>
                </ul>
              </nav>
              <div className="flex items-center gap-3 mt-1">
                <div className="bg-black text-white px-3 py-1.5 text-xs font-bold">A-</div>
                <div className="flex items-center gap-2">
                  <Search size={20} className="text-gray-600" />
                  <div className="relative">
                    <input type="text" placeholder="Ask anything about India-Mexico services..." value={searchText} onChange={(e) => setSearchText(e.target.value)} className="w-96 pl-4 pr-12 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#002B5B]" />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#002B5B] text-white p-1.5 rounded">
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="lg:hidden mt-4">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
              <input type="text" placeholder="Search..." value={searchText} onChange={(e) => setSearchText(e.target.value)} className="w-full pl-10 pr-12 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#002B5B]" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#002B5B] text-white p-1.5 rounded">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Side Panel */}
      {menuOpen && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setMenuOpen(false)}></div>
          <div className="fixed top-0 right-0 h-full w-80 bg-[#002B5B] shadow-2xl z-50 overflow-y-auto transform transition-transform duration-300">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <div className="text-white text-xl font-semibold">Menu</div>
                <button onClick={() => setMenuOpen(false)} className="text-white hover:text-gray-300">
                  <X size={28} />
                </button>
              </div>
              
              <nav className="space-y-1">
                <a href="#" className="block text-white bg-blue-600 px-4 py-3 rounded font-medium hover:bg-blue-700">Home</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">Embassy</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">Bilateral Relations</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">Indian Association of Mexico</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">Visa, Passport & Consular</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">Commercial</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">Culture</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">Media Centre</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">Tenders</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">IndMex</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">IMRC</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">ITEC/Education</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">Contact Us</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">Work with Us</a>
              </nav>

              <div className="mt-8 pt-8 border-t border-white/20">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-white text-sm font-semibold mb-3">Accessibility</div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white text-sm">Font Size</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setFontSize(Math.max(12, fontSize - 2))} className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded text-sm">A</button>
                      <button onClick={() => setFontSize(Math.min(20, fontSize + 2))} className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded">A</button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm">Theme</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setIsDark(false)} className={`w-8 h-8 rounded ${!isDark ? 'bg-white' : 'bg-gray-600'}`}></button>
                      <button onClick={() => setIsDark(true)} className={`w-8 h-8 rounded ${isDark ? 'bg-gray-800' : 'bg-white/20 border-2 border-white'}`}></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}