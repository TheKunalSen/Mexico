import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export default function News() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const spotlightItems = [
    "Notification",
    "Caution: Fake/ fraudulent Indian e-Visa websites",
    "Fraudulent calls received by Indian nationals in México",
    "Advisory to Indian Nationals in Mexico and Belize",
    "Important advisory for Indian citizens traveling to Mexico without proper documentation 25 May 2025",
    "Migration laws of Mexico",
    "Advisory on overcharging by agents for overseas recruitment, offering fake overseas jobs and illegal recruitment"
  ];

  const slides = spotlightItems.map(title => ({
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    title: title
  }));

  const importantLinks = [
    "Registration of NRIs/PIOs/OCIs",
    "Feedback",
    "Right to Information",
    "Press Releases",
    "List of Holidays",
    "Tenders",
    "Events & Photo Gallery",
    "Publications"
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-blue-500 text-lg font-medium mb-2">Spotlight & Announcement</h2>
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900">News and Events</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Spotlight */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Header */}
              <div className="bg-blue-900 text-white px-6 py-4">
                <h3 className="text-xl font-semibold text-center">Spotlight</h3>
              </div>

              {/* Image Slider */}
              <div className="relative">
                <div className="relative h-76 overflow-hidden">
                  <img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay bar at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-black/60 px-6 py-4">
                    <h4 className="text-white text-lg font-medium flex-1">{slides[currentSlide].title}</h4>
                    <button className="bg-blue-800 hover:bg-blue-700 text-white px-6 py-2 rounded flex items-center gap-2 transition ml-4">
                      View More
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Navigation Arrows */}
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 transition"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 transition"
                  >
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>
                </div>
              </div>

              {/* Spotlight Items List */}
              <div className="p-6">
                <ul className="space-y-4">
                  {spotlightItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-700 hover:text-blue-900 cursor-pointer transition">
                      <span className="text-blue-900 mt-1">•</span>
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Important Links */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-blue-500 text-white px-6 py-4">
                <h3 className="text-lg font-semibold">Important Links</h3>
              </div>
              <div className="p-4">
                <ul className="space-y-3">
                  {importantLinks.map((link, index) => (
                    <li key={index}>
                      <a href="#" className="text-gray-700 hover:text-blue-600 text-sm flex items-start gap-2 transition">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>{link}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Newsletter and Social Media */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-blue-900 text-white px-6 py-4">
                <h3 className="text-lg font-semibold">Newsletter and Social Media</h3>
              </div>
              <div className="p-4">
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="text-gray-700 hover:text-blue-600 text-sm flex items-center justify-between transition group">
                      <div className="flex items-center gap-2">
                        <span className="text-blue-500">•</span>
                        <span>Newsletter</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-700 hover:text-blue-600 text-sm flex items-center justify-between transition group">
                      <div className="flex items-center gap-2">
                        <span className="text-blue-500">•</span>
                        <span>Facebook</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-700 hover:text-blue-600 text-sm flex items-center justify-between transition group">
                      <div className="flex items-center gap-2">
                        <span className="text-blue-500">•</span>
                        <span>Twitter</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-red-600 text-white px-6 py-4">
                <h3 className="text-lg font-semibold">EMERGENCY CONTACT</h3>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">📞</span>
                  <span className="text-2xl font-bold text-red-600">554-847-7539</span>
                </div>
                <p className="text-sm text-gray-700">Only for Indian nationals in distress</p>
                <p className="text-xs text-gray-600">(NOT for general consular queries)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}