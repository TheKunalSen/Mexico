import React, { useEffect } from "react";

// Placeholder images - replace with your actual imports
import businessBg from "../../assets/Mobile-banner-sample-2.png";
import mexicanBg from "../../assets/Mobile-banner-sample-1.png";
import indianBg from "../../assets/Mobile-banner.png";

const ServiceCard = ({ card, index }) => {
  return (
    <article
      className="relative text-white rounded-4xl w-full xl:w-[calc(33.333%-1.333rem)] xl:max-w-[440px] h-[280px] sm:h-[270px] overflow-hidden transition-all duration-300"
      role="region"
      aria-labelledby={`card-title-${index}`}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center h-full"
        style={{ backgroundImage: `url(${card.bg})` }}
        role="img"
        aria-label={`Background image for ${card.title}`}
      ></div>

      {/* Card Content */}
      <div className="relative z-10 flex flex-col justify-between h-full p-6 sm:p-8 text-left">
        <div>
          <h3 
            id={`card-title-${index}`}
            className="text-base sm:text-lg font-semibold mb-2"
          >
            {card.title}
          </h3>
          <p 
            className="text-xs sm:text-sm opacity-90 leading-snug"
            aria-label={`Description for ${card.title}`}
          >
            {card.text}
          </p>
        </div>

        <button
          className="bg-white font-medium px-4 sm:px-5 py-2 rounded-full flex items-center gap-2 hover:bg-gray-100 transition self-start text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
          style={{ color: card.btnColor }}
          aria-label={`${card.btnText} for ${card.title}`}
        >
          {card.btnText} <span aria-hidden="true" className="text-lg">→</span>
        </button>
      </div>
    </article>
  );
};

function Welcome() {
  useEffect(() => {
    // Set dark mode by default on component mount
    document.documentElement.classList.add('dark');
  }, []);

  const cards = [
    {
      title: "For Indian Citizens",
      text: "Passport, document attestation, and registration made simple and hassle-free.",
      btnColor: "var(--cardbtn-indian)",
      btnText: "Apply Now",
      bg: indianBg,
    },
    {
      title: "For Mexican Citizens",
      text: "Apply for visas, discover tourism options, and study opportunities in India with clear guidance.",
      btnColor: "var(--cardbtn-mexican)",
      btnText: "Plan Your Visit",
      bg: mexicanBg,
    },
    {
      title: "For Businesses / Media",
      text: "Stay informed on trade opportunities, press releases, and cultural or business events.",
      btnColor: "var(--cardbtn-business)",
      btnText: "Explore Opportunities",
      bg: businessBg,
    },
  ];

  return (
    <section 
      className="bg-white text-center py-8 sm:py-12 md:py-16 px-4 sm:px-6 overflow-hidden w-full" 
      style={{ backgroundColor: 'var(--bgcolor)' }}
      aria-labelledby="welcome-heading"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Title Section */}
        <div className="relative mb-8 sm:mb-10 h-20 sm:h-24 md:h-28 flex items-center justify-center overflow-hidden">
          <h1
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[120px] font-extrabold absolute select-none z-0 whitespace-nowrap left-1/2 -translate-x-1/2"
            style={{ color: "var(--welcomebg)", letterSpacing: '0.1em' }}
            aria-hidden="true"
          >
            WELCOME
          </h1>
          <h2 
            id="welcome-heading"
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold relative z-10 px-4" 
            style={{ color: "var(--mainheadingtext)" }}
          >
            Welcome to the Embassy of India, Mexico City
          </h2>
        </div>

        {/* Description */}
        <p 
          className="mx-auto leading-relaxed text-sm sm:text-base px-2" 
          style={{ color: "var(--descriptiontext)" }}
          aria-label="Embassy description and services overview"
        >
          Welcome to the Embassy of India in Mexico! We are committed to serving
          Indian and Mexican citizens, businesses, and media by providing essential
          consular services, visa support, trade information, and cultural updates.
          Explore our website to access resources, stay informed, and connect with
          us effortlessly. Find the right services and information for citizens,
          visitors, and businesses at a glance.
        </p>

        {/* Cards Section */}
        <div 
          className="mt-8 sm:mt-12 flex flex-col xl:flex-row justify-center items-stretch gap-6 sm:gap-8 w-full overflow-hidden h-full mb-5"
          role="list"
          aria-label="Embassy services for different audiences"
        >
          {cards.map((card, index) => (
            <ServiceCard key={index} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Welcome;