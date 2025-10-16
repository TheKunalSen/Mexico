import React from "react";
import indianBg from "../assets/mobile-banner.png";
import mexicanBg from "../assets/mobile-banner-sample.png";
import businessBg from "../assets/mobile-banner-sample-1.png";

function Welcome() {
  return (
    <section className="bg-white text-center py-16 px-6">
      {/* Title Section */}
      <div className="relative">
        <h1 className="text-[100px] font-extrabold text-gray-200 absolute inset-x-0 top-0 select-none -z-10">
          WELCOME
        </h1>
        <h2 className="text-3xl md:text-4xl font-semibold text-[#24316A] relative">
          Welcome to the Embassy of India, Mexico City
        </h2>
      </div>

      {/* Description */}
      <p className="text-gray-600 max-w-4xl mx-auto mt-6 leading-relaxed">
        Welcome to the Embassy of India in Mexico! We are committed to serving
        Indian and Mexican citizens, businesses, and media by providing essential
        consular services, visa support, trade information, and cultural updates.
        Explore our website to access resources, stay informed, and connect with
        us effortlessly. Find the right services and information for citizens,
        visitors, and businesses at a glance.
      </p>

      {/* Cards Section */}
      <div className="mt-12 flex flex-col md:flex-row justify-center items-center gap-6">
        {/* Card 1 */}
        <div
          className="relative text-white p-8 rounded-xl w-full md:w-80 shadow-lg hover:shadow-2xl transition-shadow bg-cover bg-center"
          style={{ backgroundImage: `url(${indianBg})` }}
        >
          <div className="absolute inset-0 bg-[#1D2C6A]/80 rounded-xl"></div>
          <div className="relative z-10">
            <h3 className="text-lg font-semibold mb-2">For Indian Citizens</h3>
            <p className="text-sm mb-6">
              Passport, document attestation, and registration made simple and
              hassle-free.
            </p>
            <button className="bg-white text-[#1D2C6A] font-medium px-5 py-2 rounded-full flex items-center justify-center mx-auto gap-2 hover:bg-gray-100 transition">
              Apply Now <span className="text-lg">→</span>
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div
          className="relative text-white p-8 rounded-xl w-full md:w-80 shadow-lg hover:shadow-2xl transition-shadow bg-cover bg-center"
          style={{ backgroundImage: `url(${mexicanBg})` }}
        >
          <div className="absolute inset-0 bg-[#166DDB]/80 rounded-xl"></div>
          <div className="relative z-10">
            <h3 className="text-lg font-semibold mb-2">For Mexican Citizens</h3>
            <p className="text-sm mb-6">
              Apply for visas, discover tourism options, and study opportunities
              in India with clear guidance.
            </p>
            <button className="bg-white text-[#166DDB] font-medium px-5 py-2 rounded-full flex items-center justify-center mx-auto gap-2 hover:bg-gray-100 transition">
              Plan Your Visit <span className="text-lg">→</span>
            </button>
          </div>
        </div>

        {/* Card 3 */}
        <div
          className="relative text-white p-8 rounded-xl w-full md:w-80 shadow-lg hover:shadow-2xl transition-shadow bg-cover bg-center"
          style={{ backgroundImage: `url(${businessBg})` }}
        >
          <div className="absolute inset-0 bg-[#0F2B63]/80 rounded-xl"></div>
          <div className="relative z-10">
            <h3 className="text-lg font-semibold mb-2">
              For Businesses / Media
            </h3>
            <p className="text-sm mb-6">
              Stay informed on trade opportunities, press releases, and cultural
              or business events.
            </p>
            <button className="bg-white text-[#0F2B63] font-medium px-5 py-2 rounded-full flex items-center justify-center mx-auto gap-2 hover:bg-gray-100 transition">
              Explore Opportunities <span className="text-lg">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Welcome;
