import React, { useState } from 'react';
import { Search, Send, Plus, Minus, Sun, Moon } from 'lucide-react';

export default function EmbassyHeader() {
  const [searchText, setSearchText] = useState('');
  const [fontSize, setFontSize] = useState(16);
  const [isDark, setIsDark] = useState(false);

  return (
    <div className="w-full">
      {/* Top Navy Bar */}
      <div className="bg-[#002B5B] text-white px-6 py-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-6">
          <span>26 Sept 2025 | Fri</span>
          <div className="flex items-center gap-2">
            <span className="w-5 h-3.5 bg-gradient-to-b from-orange-500 via-white to-green-600"></span>
            <span>PM</span>
          </div>
          <div className="flex items-center gap-2">
            <span>05:06:21</span>
            <span className="w-5 h-3.5 bg-gradient-to-r from-green-600 via-white to-red-600"></span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <a href="#main" className="hover:underline">Skip to main content</a>
          <span className="text-gray-400">|</span>
          <a href="#" className="hover:underline">Screen Reader Access</a>
          <span className="text-gray-400">|</span>
          <div className="flex items-center gap-2">
            <span>Text Size</span>
            <span className="text-gray-400">—</span>
            <button 
              onClick={() => setFontSize(Math.max(12, fontSize - 2))}
              className="hover:text-gray-300"
            >
              A
            </button>
            <button 
              onClick={() => setFontSize(Math.min(20, fontSize + 2))}
              className="hover:text-gray-300 text-lg"
            >
              A
            </button>
            <Plus size={14} className="cursor-pointer hover:text-gray-300" onClick={() => setFontSize(Math.min(20, fontSize + 2))} />
          </div>
          <span className="text-gray-400">|</span>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setIsDark(false)}
              className={`w-4 h-4 ${!isDark ? 'bg-white' : 'bg-gray-600'}`}
            ></button>
            <button 
              onClick={() => setIsDark(true)}
              className={`w-4 h-4 ${isDark ? 'bg-gray-800' : 'bg-white border border-gray-400'}`}
            ></button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-start justify-between gap-8">
            {/* Left: Logo and Text */}
            <div className="flex items-center gap-4 flex-shrink-0">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png" 
                alt="Indian Emblem" 
                className="h-20 w-20"
              />
              <div>
                <div className="text-[#002B5B] text-lg font-semibold mb-1">
                  भारत का दूतावास, मेक्सिको सिटी
                </div>
                <div className="text-[#002B5B] text-base font-medium">
                  Embassy of India Mexico City
                </div>
                <div className="text-[#002B5B] text-sm font-medium mt-0.5">
                  High Commission of India to Belize
                </div>
              </div>
            </div>

            {/* Right: Navigation with two rows */}
            <div className="flex-1 flex flex-col items-end gap-3">
              {/* First Row Navigation */}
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

              {/* Second Row Navigation */}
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

              {/* Search Bar */}
              <div className="flex items-center gap-3 mt-1">
                <div className="bg-black text-white px-3 py-1.5 text-xs font-bold">
                  A-
                </div>
                <div className="flex items-center gap-2">
                  <Search size={20} className="text-gray-600" />
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Ask anything about India-Mexico services..."
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                      className="w-96 pl-4 pr-12 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#002B5B]"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#002B5B] text-white p-1.5 rounded">
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}