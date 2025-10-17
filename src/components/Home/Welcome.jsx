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

  i18n.use(initReactI18next).init({
    resources: {
      en: {
        translation: {
          // Section
          welcomeTitle: "Welcome to the Embassy of India, Mexico City",
          welcomeHeading: "WELCOME",
          welcomeDescription:
            "Welcome to the Embassy of India in Mexico! We are committed to serving Indian and Mexican citizens, businesses, and media by providing essential consular services, visa support, trade information, and cultural updates. Explore our website to access resources, stay informed, and connect with us effortlessly. Find the right services and information for citizens, visitors, and businesses at a glance.",

          // Cards
          card1Title: "For Indian Citizens",
          card1Text:
            "Passport, document attestation, and registration made simple and hassle-free.",
          card1Btn: "Apply Now",

          card2Title: "For Mexican Citizens",
          card2Text:
            "Apply for visas, discover tourism options, and study opportunities in India with clear guidance.",
          card2Btn: "Plan Your Visit",

          card3Title: "For Businesses / Media",
          card3Text:
            "Stay informed on trade opportunities, press releases, and cultural or business events.",
          card3Btn: "Explore Opportunities",
        },
      },

      es: {
        translation: {
          welcomeTitle: "Bienvenido a la Embajada de la India, Ciudad de México",
          welcomeHeading: "BIENVENIDO",
          welcomeDescription:
            "¡Bienvenido a la Embajada de la India en México! Estamos comprometidos a servir a los ciudadanos indios y mexicanos, empresas y medios de comunicación brindando servicios consulares, apoyo de visado, información comercial y actualizaciones culturales. Explore nuestro sitio web para acceder a recursos, mantenerse informado y conectarse fácilmente con nosotros. Encuentre los servicios e información adecuados para ciudadanos, visitantes y empresas de un vistazo.",

          card1Title: "Para ciudadanos indios",
          card1Text:
            "Pasaporte, legalización de documentos y registro de forma simple y sin complicaciones.",
          card1Btn: "Solicitar ahora",

          card2Title: "Para ciudadanos mexicanos",
          card2Text:
            "Solicite visados, descubra opciones turísticas y oportunidades de estudio en India con orientación clara.",
          card2Btn: "Planifique su visita",

          card3Title: "Para empresas / medios",
          card3Text:
            "Manténgase informado sobre oportunidades comerciales, comunicados de prensa y eventos culturales o empresariales.",
          card3Btn: "Explorar oportunidades",
        },
      },

      hi: {
        translation: {
          welcomeTitle: "भारत के दूतावास, मेक्सिको सिटी में आपका स्वागत है",
          welcomeHeading: "स्वागत है",
          welcomeDescription:
            "मेक्सिको में भारत के दूतावास में आपका स्वागत है! हम भारतीय और मैक्सिकन नागरिकों, व्यवसायों और मीडिया की सेवा करने के लिए प्रतिबद्ध हैं, आवश्यक वाणिज्यिक सेवाएँ, वीज़ा सहायता, व्यापार जानकारी और सांस्कृतिक अपडेट प्रदान करते हैं। हमारे वेबसाइट का अन्वेषण करें, जानकारी प्राप्त करें और आसानी से हमसे जुड़ें। नागरिकों, आगंतुकों और व्यवसायों के लिए सही सेवाएँ और जानकारी एक नज़र में पाएं।",

          card1Title: "भारतीय नागरिकों के लिए",
          card1Text:
            "पासपोर्ट, दस्तावेज़ सत्यापन और पंजीकरण को सरल और परेशानी मुक्त बनाया गया है।",
          card1Btn: "अभी आवेदन करें",

          card2Title: "मेक्सिकन नागरिकों के लिए",
          card2Text:
            "वीज़ा के लिए आवेदन करें, पर्यटन विकल्पों और भारत में अध्ययन के अवसरों की जानकारी प्राप्त करें।",
          card2Btn: "अपनी यात्रा की योजना बनाएं",

          card3Title: "व्यवसायों / मीडिया के लिए",
          card3Text:
            "व्यापार के अवसरों, प्रेस विज्ञप्तियों और सांस्कृतिक या व्यावसायिक आयोजनों से जुड़े रहें।",
          card3Btn: "अवसर देखें",
        },
      },

      fr: {
        translation: {
          welcomeTitle: "Bienvenue à l'Ambassade de l'Inde, Mexico",
          welcomeHeading: "BIENVENUE",
          welcomeDescription:
            "Bienvenue à l'Ambassade de l'Inde au Mexique ! Nous nous engageons à servir les citoyens indiens et mexicains, les entreprises et les médias en fournissant des services consulaires essentiels, une assistance pour les visas, des informations commerciales et des mises à jour culturelles. Explorez notre site Web pour accéder aux ressources, rester informé et nous contacter facilement. Trouvez les services et informations adaptés pour les citoyens, les visiteurs et les entreprises en un coup d’œil.",

          card1Title: "Pour les citoyens indiens",
          card1Text:
            "Passeport, authentification de documents et enregistrement simplifiés et sans tracas.",
          card1Btn: "Postulez maintenant",

          card2Title: "Pour les citoyens mexicains",
          card2Text:
            "Demandez un visa, découvrez des options touristiques et des opportunités d'études en Inde avec des conseils clairs.",
          card2Btn: "Planifiez votre visite",

          card3Title: "Pour les entreprises / médias",
          card3Text:
            "Restez informé des opportunités commerciales, des communiqués de presse et des événements culturels ou économiques.",
          card3Btn: "Explorer les opportunités",
        },
      },
    },
    lng: "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });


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