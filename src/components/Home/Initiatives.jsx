import React from "react";
import makein from "../../assets/Home/makein.png";
import Ellipse1217 from "../../assets/Home/Ellipse1217.png";
import Ellipse1218 from "../../assets/Home/Ellipse1218.png";
const InitiativeCard = ({ image, title, description, link }) => {
  return (
    <div className="w-72 bg-white   shadow-[0px_4px_10px_rgba(0,0,0,0.05)] overflow-hidden   ">
      {/* Image */}
      <div className="flex justify-center items-center p-6 border-b-[1px] border-[#CCD3D8] mb-3">
        <img
          src={image}
          alt={title}
          className="w-24 h-24 object-contain rounded-full shadow-sm"
        />
      </div>

      {/* Content */}
      <div className="px-6 pb-6 flex flex-col justify-between">
        <h3 className="text-[var(--mainheadingtext)] font-[500] text-[16px] mb-2">
          {title}
        </h3>
        <p className="text-[var(--greytext)] text-[14px] font-[400] leading-relaxed mb-4">
          {description}
        </p>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--secondaryheadingtext)] font-medium text-sm hover:underline flex  gap-1"
        >
          Read More{" "}
          <span className="text-[var(--secondaryheadingtext)]">→</span>
        </a>
      </div>
    </div>
  );
};
const Initiatives = () => {

  i18n.use(initReactI18next).init({
    resources: {
      en: {
        translation: {
          moreDevelopmentEndeavours: "More Development Endeavours",
          indianGovernmentInitiatives: "Indian Government Initiatives",
          initiatives: {
            makeInIndia: {
              title: "Make in India",
              desc: "This initiative was introduced to encourage multinational and national companies to manufacture their products."
            },
            mannKiBaat: {
              title: "Mann Ki Baat",
              desc: "My dear countrymen, Namaskar. Today as I speak to you in 'Mann ki Baat', there is a deep anguish in my heart."
            },
            harGharTiranga: {
              title: "Har Ghar Tiranga",
              desc: "‘Har Ghar Tiranga’ is a campaign that started under the aegis of Azadi Ka Amrit Mahotsav to encourage people to bring the flag home."
            },
            upTradeShow: {
              title: "UP International Trade Show",
              desc: "The UP International Trade Show 2025 is the flagship B2B and B2C event of the Uttar Pradesh Government."
            },
            readMore: "Read More"
          }
        }
      },
      hi: {
        translation: {
          moreDevelopmentEndeavours: "अधिक विकास पहल",
          indianGovernmentInitiatives: "भारतीय सरकारी पहल",
          initiatives: {
            makeInIndia: {
              title: "मेक इन इंडिया",
              desc: "इस पहल की शुरुआत बहुराष्ट्रीय और राष्ट्रीय कंपनियों को भारत में अपने उत्पादों का निर्माण करने के लिए प्रोत्साहित करने हेतु की गई थी।"
            },
            mannKiBaat: {
              title: "मन की बात",
              desc: "मेरे प्यारे देशवासियों, नमस्कार। आज जब मैं आपसे ‘मन की बात’ कर रहा हूं, मेरे मन में गहरी वेदना है।"
            },
            harGharTiranga: {
              title: "हर घर तिरंगा",
              desc: "‘हर घर तिरंगा’ अभियान आज़ादी का अमृत महोत्सव के तहत लोगों को अपने घरों में तिरंगा फहराने के लिए प्रेरित करने के लिए शुरू किया गया था।"
            },
            upTradeShow: {
              title: "उत्तर प्रदेश अंतरराष्ट्रीय व्यापार मेला",
              desc: "उत्तर प्रदेश अंतरराष्ट्रीय व्यापार मेला 2025 राज्य सरकार का प्रमुख बी2बी और बी2सी कार्यक्रम है।"
            },
            readMore: "और पढ़ें"
          }
        }
      },
      es: {
        translation: {
          moreDevelopmentEndeavours: "Más Iniciativas de Desarrollo",
          indianGovernmentInitiatives: "Iniciativas del Gobierno de la India",
          initiatives: {
            makeInIndia: {
              title: "Make in India",
              desc: "Esta iniciativa fue introducida para alentar a las empresas multinacionales y nacionales a fabricar sus productos."
            },
            mannKiBaat: {
              title: "Mann Ki Baat",
              desc: "Mis queridos compatriotas, Namaskar. Hoy, mientras hablo con ustedes en 'Mann Ki Baat', hay una profunda angustia en mi corazón."
            },
            harGharTiranga: {
              title: "Har Ghar Tiranga",
              desc: "‘Har Ghar Tiranga’ es una campaña iniciada bajo los auspicios de Azadi Ka Amrit Mahotsav para alentar a las personas a llevar la bandera a casa."
            },
            upTradeShow: {
              title: "Feria Internacional de Comercio de UP",
              desc: "La Feria Internacional de Comercio de UP 2025 es el evento insignia B2B y B2C del Gobierno de Uttar Pradesh."
            },
            readMore: "Leer más"
          }
        }
      },
      fr: {
        translation: {
          moreDevelopmentEndeavours: "Autres initiatives de développement",
          indianGovernmentInitiatives: "Initiatives du gouvernement indien",
          initiatives: {
            makeInIndia: {
              title: "Make in India",
              desc: "Cette initiative a été lancée pour encourager les entreprises multinationales et nationales à fabriquer leurs produits en Inde."
            },
            mannKiBaat: {
              title: "Mann Ki Baat",
              desc: "Mes chers compatriotes, Namaskar. Aujourd'hui, alors que je m'adresse à vous dans 'Mann Ki Baat', il y a une profonde douleur dans mon cœur."
            },
            harGharTiranga: {
              title: "Har Ghar Tiranga",
              desc: "‘Har Ghar Tiranga’ est une campagne lancée sous les auspices de l’Azadi Ka Amrit Mahotsav pour encourager les gens à hisser le drapeau chez eux."
            },
            upTradeShow: {
              title: "Salon international du commerce de l'UP",
              desc: "Le salon international du commerce de l'UP 2025 est l'événement phare B2B et B2C du gouvernement de l'Uttar Pradesh."
            },
            readMore: "En savoir plus"
          }
        }
      }
    },
    lng: "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false }
  });



  const initiatives = [
    {
      image: makein,
      title: "Make in India",
      description:
        "This initiative was introduced to encourage multinational and national companies to manufacture their products.",
      link: "/home/makein.png",
    },
    {
      image: Ellipse1217,
      title: "Mann Ki Baat",
      description:
        "My dear countrymen, Namaskar. Today as I speak to you in 'Mann ki Baat', there is a deep anguish in my heart.",
      link: "/home/makein.png",
    },
    {
      image: Ellipse1218,
      title: "Har Ghar Tiranga",
      description:
        "Har Ghar Tiranga’ is a campaign that started under the aegis of Azadi Ka Amrit Mahotsav to encourage people to bring the ",
      link: "/home/makein.png",
    },
    {
      image: Ellipse1217,
      title: "UP International Trade Show ",
      description:
        "The UP International Trade Show 2025 is the flagship B2B and B2C event of the Uttar Pradesh Government, ",
      link: "/home/makein.png",
    },
  ];
  return (
    <div className="w-full bg-white py-[50px]">
      <div className="flex flex-col justify-center items-center">
        <p className="text-[var(--secondaryheadingtext)] font-[500] text-[18px]">
          More Development Endeavours
        </p>
        <h1 className="text-[var(--mainheadingtext)] font-[700] text-[36px]">
          Indian Government Initiatives
        </h1>

        <div className="flex flex-wrap justify-center mt-10 gap-6">
          {initiatives.map((item, index) => (
            <InitiativeCard key={index} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
};
export default Initiatives;
