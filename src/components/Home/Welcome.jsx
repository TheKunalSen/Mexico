import React from "react";

// Placeholder images - replace with your actual imports
import businessBg from "../../assets/Mobile-banner-sample-2.png";
import mexicanBg from "../../assets/Mobile-banner-sample-1.png";
import indianBg from "../../assets/Mobile-banner.png";

function Welcome() {
  const cards = [
    {
      title: "For Indian Citizens",
      text: "Passport, document attestation, and registration made simple and hassle-free.",
      btnColor: "#166DDB",
      btnText: "Apply Now",
      bg: indianBg,
    },
    {
      title: "For Mexican Citizens",
      text: "Apply for visas, discover tourism options, and study opportunities in India with clear guidance.",
      btnColor: "#1D2C6A",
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
    <section className="bg-white text-center py-8 sm:py-12 md:py-16 px-4 sm:px-6 overflow-hidden w-full">
      <div className="max-w-7xl mx-auto w-full">
        {/* Title Section */}
        <div className="relative mb-8 sm:mb-10 h-20 sm:h-24 md:h-28 flex items-center justify-center overflow-hidden">
          <h1
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[120px] font-extrabold absolute select-none z-0 whitespace-nowrap left-1/2 -translate-x-1/2"
            style={{ color: "#1C2B781A", letterSpacing: '0.1em' }}
          >
            WELCOME
          </h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-[#1C2B78] relative z-10 px-4">
            Welcome to the Embassy of India, Mexico City
          </h2>
        </div>

        {/* Description */}
        <p className="text-[#1F1F1F] mx-auto leading-relaxed text-sm sm:text-base px-2">
          Welcome to the Embassy of India in Mexico! We are committed to serving
          Indian and Mexican citizens, businesses, and media by providing essential
          consular services, visa support, trade information, and cultural updates.
          Explore our website to access resources, stay informed, and connect with
          us effortlessly. Find the right services and information for citizens,
          visitors, and businesses at a glance.
        </p>

        {/* Cards Section */}
        <div className="mt-8 sm:mt-12 flex flex-col xl:flex-row justify-center items-stretch gap-6 sm:gap-8 w-full overflow-hidden h-full mb-5">
          {cards.map((card, index) => (
            <div
              key={index}
              className="relative text-white rounded-4xl w-full xl:w-[calc(33.333%-1.333rem)] xl:max-w-[440px] h-[280px] sm:h-[270px] overflow-hidden transition-all duration-300 "
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center h-full"
                style={{ backgroundImage: `url(${card.bg})` }}
              ></div>

              {/* Card Content */}
              <div className="relative z-10 flex flex-col justify-between h-full p-6 sm:p-8 text-left">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2">{card.title}</h3>
                  <p className="text-xs sm:text-sm opacity-90 leading-snug">{card.text}</p>
                </div>

                <button
                  className="bg-white font-medium px-4 sm:px-5 py-2 rounded-full flex items-center gap-2 hover:bg-gray-100 transition self-start text-sm sm:text-base"
                  style={{ color: card.btnColor }}
                >
                  {card.btnText} <span className="text-lg">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Welcome;