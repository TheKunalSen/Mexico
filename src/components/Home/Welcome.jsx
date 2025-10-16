import React from "react";
import businessBg from "../../assets/Mobile-banner-sample-2.png";
import mexicanBg from "../../assets/Mobile-banner-sample-1.png";
import indianBg from "../../assets/Mobile-banner.png";

function Welcome() {
  const cards = [
    {
      title: "For Indian Citizens",
      text: "Passport, document attestation, and registration made simple and hassle-free.",
      btnColor: "#1D2C6A",
      btnText: "Apply Now",
      bg: indianBg,
    },
    {
      title: "For Mexican Citizens",
      text: "Apply for visas, discover tourism options, and study opportunities in India with clear guidance.",
      btnColor: "#166DDB",
      btnText: "Plan Your Visit",
      bg: mexicanBg,
    },
    {
      title: "For Businesses / Media",
      text: "Stay informed on trade opportunities, press releases, and cultural or business events.",
      btnColor: "#0F2B63",
      btnText: "Explore Opportunities",
      bg: businessBg,
    },
  ];

  return (
    <section className="bg-white text-center py-16 px-6">
      {/* Title Section */}
      <div className="relative mb-10">
        <h1
          className="text-[120px] md:text-[110px] font-extrabold absolute inset-x-0 top-1/2 -translate-y-1/2 select-none z-0 whitespace-nowrap overflow-visible"
          style={{ color: "#1C2B781A", letterSpacing: '0.1em' }}
        >
          WELCOME
        </h1>
        <h2 className="text-3xl md:text-4xl font-semibold text-[#1C2B78] relative z-10 px-4">
          Welcome to the Embassy of India, Mexico City
        </h2>
      </div>

      {/* Description */}
      <p className="text-[#1F1F1F] max-w-7xl mx-auto leading-relaxed">
        Welcome to the Embassy of India in Mexico! We are committed to serving
        Indian and Mexican citizens, businesses, and media by providing essential
        consular services, visa support, trade information, and cultural updates.
        Explore our website to access resources, stay informed, and connect with
        us effortlessly. Find the right services and information for citizens,
        visitors, and businesses at a glance.
      </p>

      {/* Cards Section */}
      <div className="mt-12 flex flex-col md:flex-row justify-center items-center gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="relative text-white p-8 rounded-2xl w-full md:w-80 h-64 hover:shadow-lg transition-all duration-300 bg-cover bg-center"
            style={{ backgroundImage: `url(${card.bg})` }}
          >
            {/* Dark overlay for better text visibility */}
            <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>

            {/* Card Content */}
            <div className="relative z-10 flex flex-col justify-between h-full text-left">
              <div>
                <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
                <p className="text-sm opacity-90 leading-snug">{card.text}</p>
              </div>
              <button
                className="bg-white font-medium px-5 py-2 rounded-full flex items-center gap-2 hover:bg-gray-100 transition self-start"
                style={{ color: card.btnColor }}
              >
                {card.btnText} <span className="text-lg">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Welcome;