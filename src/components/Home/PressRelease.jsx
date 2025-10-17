import React from "react";
import pdf from "../../assets/Home/PDF-icon.gif.png"

const PressRelease = () => {

  const releases = [
    {
      title:
        "Prime Minister meets President of Mexico on the sidelines of G7 Summit (June 17, 2025)",
      new: true,
      pdf: true,
    },
    {
      title:
        "State day celebrations of Odisha and Gujarat - 8 June 2025",
      new: false,
      pdf: true,
    },
    {
      title:
        "Indian Film Festival in Queretaro, Mexico - 23 March 2025",
      new: false,
      pdf: false,
    },
    {
      title:
        "Buyers-Sellers meet (BSM) for plastic industries from India and Mexico - 10 March 2025",
      new: false,
      pdf: true,
    },
    {
      title:
        "76th Republic Day celebrations by Embassy of India in Mexico - 27 January 2025",
      new: false,
      pdf: true,
    },
    {
      title:
        "Unveiling of Mahatma Gandhi statue at University of Belize by Hon’ble Prime Minister H.E. Mr. John Briceño - 11 January 2025",
      new: false,
      pdf: false,
    },
    {
      title:
        "Maharashtra Utsav with Ganesh Chaturthi celebrations organized in Mexico City by Embassy of India and Indian Association of Mexico - 31 August 2025",
      new: false,
      pdf: true,
    },
    {
      title:
        "Namaste India Tourism Promotion Event organized by the Embassy of India - 13 July 2025",
      new: false,
      pdf: false,
    },
    {
      title:
        "76th Republic Day celebrations by Embassy of India in Mexico - 27 January 2025",
      new: false,
      pdf: true,
    },
    {
      title:
        "Unveiling of Mahatma Gandhi statue at University of Belize by Hon’ble Prime Minister H.E. Mr. John Briceño - 11 January 2025",
      new: false,
      pdf: false,
    },
    {
      title:
        "Maharashtra Utsav with Ganesh Chaturthi celebrations organized in Mexico City by Embassy of India and Indian Association of Mexico - 31 August 2025",
      new: false,
      pdf: true,
    },
    {
      title:
        "Namaste India Tourism Promotion Event organized by the Embassy of India - 13 July 2025",
      new: false,
      pdf: false,
    },
  ];

  i18n.use(initReactI18next).init({
    resources: {
      en: {
        translation: {
          // Section Titles
          spotlightAndAnnouncement: "Spotlight & Announcement",
          pressRelease: "Press Release",

          // Press Release Titles
          press1:
            "Prime Minister meets President of Mexico on the sidelines of G7 Summit (June 17, 2025)",
          press2: "State day celebrations of Odisha and Gujarat - 8 June 2025",
          press3: "Indian Film Festival in Queretaro, Mexico - 23 March 2025",
          press4:
            "Buyers-Sellers meet (BSM) for plastic industries from India and Mexico - 10 March 2025",
          press5:
            "76th Republic Day celebrations by Embassy of India in Mexico - 27 January 2025",
          press6:
            "Unveiling of Mahatma Gandhi statue at University of Belize by Hon’ble Prime Minister H.E. Mr. John Briceño - 11 January 2025",
          press7:
            "Maharashtra Utsav with Ganesh Chaturthi celebrations organized in Mexico City by Embassy of India and Indian Association of Mexico - 31 August 2025",
          press8:
            "Namaste India Tourism Promotion Event organized by the Embassy of India - 13 July 2025",

          // Labels
          newLabel: "NEW",
        },
      },

      es: {
        translation: {
          spotlightAndAnnouncement: "Destacado y Anuncio",
          pressRelease: "Comunicado de Prensa",

          press1:
            "El Primer Ministro se reúne con el Presidente de México al margen de la Cumbre del G7 (17 de junio de 2025)",
          press2:
            "Celebraciones del día estatal de Odisha y Gujarat - 8 de junio de 2025",
          press3:
            "Festival de Cine de la India en Querétaro, México - 23 de marzo de 2025",
          press4:
            "Reunión de Compradores y Vendedores (BSM) para la industria del plástico de India y México - 10 de marzo de 2025",
          press5:
            "Celebraciones del 76º Día de la República organizadas por la Embajada de la India en México - 27 de enero de 2025",
          press6:
            "Inauguración de la estatua de Mahatma Gandhi en la Universidad de Belice por el Honorable Primer Ministro H.E. Sr. John Briceño - 11 de enero de 2025",
          press7:
            "Maharashtra Utsav con celebraciones de Ganesh Chaturthi organizado en Ciudad de México por la Embajada de la India y la Asociación India de México - 31 de agosto de 2025",
          press8:
            "Evento de Promoción Turística Namaste India organizado por la Embajada de la India - 13 de julio de 2025",

          newLabel: "NUEVO",
        },
      },

      hi: {
        translation: {
          spotlightAndAnnouncement: "मुख्य आकर्षण और घोषणा",
          pressRelease: "प्रेस विज्ञप्ति",

          press1:
            "प्रधानमंत्री ने जी7 शिखर सम्मेलन के दौरान मैक्सिको के राष्ट्रपति से मुलाकात की (17 जून, 2025)",
          press2: "ओडिशा और गुजरात राज्य दिवस समारोह - 8 जून 2025",
          press3: "क्वेरेटारो, मैक्सिको में भारतीय फिल्म महोत्सव - 23 मार्च 2025",
          press4:
            "भारत और मैक्सिको की प्लास्टिक उद्योगों के लिए खरीदार-विक्रेता बैठक (BSM) - 10 मार्च 2025",
          press5:
            "मैक्सिको में भारत के दूतावास द्वारा 76वें गणतंत्र दिवस का समारोह - 27 जनवरी 2025",
          press6:
            "बेलीज विश्वविद्यालय में महात्मा गांधी की प्रतिमा का अनावरण माननीय प्रधानमंत्री श्री जॉन ब्रिसेनो द्वारा - 11 जनवरी 2025",
          press7:
            "मैक्सिको सिटी में भारत के दूतावास और भारतीय संघ द्वारा गणेश चतुर्थी उत्सव के साथ महाराष्ट्र उत्सव - 31 अगस्त 2025",
          press8:
            "भारत के दूतावास द्वारा आयोजित नमस्ते इंडिया पर्यटन प्रचार कार्यक्रम - 13 जुलाई 2025",

          newLabel: "नया",
        },
      },

      fr: {
        translation: {
          spotlightAndAnnouncement: "Mise en lumière et annonce",
          pressRelease: "Communiqué de Presse",

          press1:
            "Le Premier ministre rencontre le Président du Mexique en marge du Sommet du G7 (17 juin 2025)",
          press2:
            "Célébrations de la journée de l’État d’Odisha et du Gujarat - 8 juin 2025",
          press3:
            "Festival du film indien à Querétaro, Mexique - 23 mars 2025",
          press4:
            "Réunion Acheteurs-Vendeurs (BSM) pour l’industrie du plastique entre l’Inde et le Mexique - 10 mars 2025",
          press5:
            "Célébrations du 76e Jour de la République organisées par l’Ambassade de l’Inde au Mexique - 27 janvier 2025",
          press6:
            "Dévoilement de la statue de Mahatma Gandhi à l’Université du Belize par le Premier ministre H.E. M. John Briceño - 11 janvier 2025",
          press7:
            "Fête du Maharashtra avec célébrations de Ganesh Chaturthi organisée à Mexico par l’Ambassade de l’Inde et l’Association Indienne du Mexique - 31 août 2025",
          press8:
            "Événement de promotion touristique Namaste India organisé par l’Ambassade de l’Inde - 13 juillet 2025",

          newLabel: "NOUVEAU",
        },
      },
    },
    lng: "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });


  return (
    <div className="bg-[#E8F4FF] py-[200px] flex flex-col items-center justify-center w-full">
      {/* Section Header */}
      <div className="text-center mb-6">
        <h3 className="text-[var(--secondaryheadingtext)] font-[500] text-[18px]">Spotlight & Announcement</h3>
        <h1 className="text-[var(--mainheadingtext)] font-[700] text-[36px]">Press Release</h1>
      </div>

      {/* Scrollable Card */}
      <div className=" overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.1)] rounded-[25px] p-12 bg-white md:w-[70%]">
        <div className="w-[90%] md:w-[100%] bg-white  overflow-y-auto max-h-[400px] scrollbar-hide">
          <ul className="space-y-4 text-gray-700 text-sm leading-relaxed">
            {releases.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center border-b border-gray-100 pb-2"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[#595656] text-[15px] font-[600]">{item.title}</span>
                  {item.pdf && (
                    <img src={pdf} alt="" />
                  )}
                  {item.new && (
                    <span className="bg-yellow-200 text-black text-xs font-semibold px-2 py-0.5 rounded">
                      NEW
                    </span>
                  )}

                </div>

              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PressRelease;
