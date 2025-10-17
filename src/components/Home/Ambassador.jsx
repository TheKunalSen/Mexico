import React from 'react';
import { CheckCircle, User, ArrowRight } from 'lucide-react';
import ambasa from "../../assets/Ambassador.png"

function Ambassador() {

  i18n.use(initReactI18next).init({
    resources: {
      en: {
        translation: {
          ambName: 'Dr. Pankaj Sharma',
          ambDesignation1: 'Ambassador of India to Mexico',
          ambDesignation2: 'High Commissioner of India to Belize',
          ambProfileBtn: 'Ambassador Profile',
          ambHeading: 'Ambassador of India to Mexico & High Commissioner of India to Belize',
          ambPara1: 'Ambassador Pankaj Sharma, a career diplomat, belongs to the 1991 Batch of the Indian Foreign Service. He took charge as the Ambassador of India to Mexico on 9th February, 2022. Prior to his current assignment in Mexico, he was the Ambassador/Permanent Representative of India to the Conference on Disarmament in Geneva, Switzerland.',
          ambPara2: 'Ambassador Sharma has over three decades of rich experience in the gamut of Indian diplomacy, covering political, security, disarmament, geo-strategic, economic & commercial affairs, and India\'s development partnerships with other countries.',
          ambPara3: 'He holds a Ph.D. in Management/Information Technology and a Master of Technology in Management and Systems from the Indian Institute of Technology, Delhi. He was a Visiting Faculty Member at the Department of Management Information Systems at the Krannert School of Management, Purdue University, USA from 2001-2002.',
          viewMore: 'View More'
        }
      },
      es: {
        translation: {
          ambName: 'Dr. Pankaj Sharma',
          ambDesignation1: 'Embajador de la India en México',
          ambDesignation2: 'Alto Comisionado de la India en Belice',
          ambProfileBtn: 'Perfil del Embajador',
          ambHeading: 'Embajador de la India en México y Alto Comisionado de la India en Belice',
          ambPara1: 'El Embajador Pankaj Sharma, diplomático de carrera, pertenece a la promoción de 1991 del Servicio Exterior de la India. Asumió el cargo de Embajador de la India en México el 9 de febrero de 2022. Antes de su actual puesto en México, fue Embajador/Representante Permanente de la India ante la Conferencia de Desarme en Ginebra, Suiza.',
          ambPara2: 'El Embajador Sharma cuenta con más de tres décadas de rica experiencia en la diplomacia india, abarcando asuntos políticos, de seguridad, desarme, geoestratégicos, económicos y comerciales, así como asociaciones de desarrollo de la India con otros países.',
          ambPara3: 'Tiene un doctorado en Gestión/Tecnología de la Información y una maestría en Tecnología en Gestión y Sistemas del Instituto Indio de Tecnología de Delhi. Fue Profesor Visitante en el Departamento de Sistemas de Información Gerencial en la Escuela de Administración Krannert, Universidad de Purdue, EE.UU. de 2001 a 2002.',
          viewMore: 'Ver más'
        }
      },
      hi: {
        translation: {
          ambName: 'डॉ. पंकज शर्मा',
          ambDesignation1: 'मेक्सिको में भारत के राजदूत',
          ambDesignation2: 'बेलीज में भारत के उच्चायुक्त',
          ambProfileBtn: 'राजदूत प्रोफ़ाइल',
          ambHeading: 'मेक्सिको में भारत के राजदूत एवं बेलीज में भारत के उच्चायुक्त',
          ambPara1: 'राजदूत पंकज शर्मा, एक कैरियर राजनयिक हैं, जो भारतीय विदेश सेवा के 1991 बैच से हैं। उन्होंने 9 फरवरी 2022 को मेक्सिको में भारत के राजदूत का पदभार संभाला। अपने वर्तमान कार्यभार से पहले, वे जिनेवा, स्विट्ज़रलैंड में निरस्त्रीकरण सम्मेलन में भारत के राजदूत/स्थायी प्रतिनिधि थे।',
          ambPara2: 'राजदूत शर्मा को भारतीय कूटनीति के क्षेत्र में तीन दशकों से अधिक का समृद्ध अनुभव है, जिसमें राजनीतिक, सुरक्षा, निरस्त्रीकरण, भू-रणनीतिक, आर्थिक और वाणिज्यिक मामलों के साथ-साथ भारत की विकास साझेदारियाँ शामिल हैं।',
          ambPara3: 'उन्होंने भारतीय प्रौद्योगिकी संस्थान, दिल्ली से प्रबंधन/सूचना प्रौद्योगिकी में पीएच.डी. और प्रबंधन एवं सिस्टम्स में एम.टेक. की डिग्री प्राप्त की है। वे 2001-2002 के दौरान पर्ड्यू विश्वविद्यालय, यूएसए के क्रैनर्ट स्कूल ऑफ मैनेजमेंट में प्रबंधन सूचना प्रणाली विभाग में अतिथि संकाय सदस्य रहे हैं।',
          viewMore: 'अधिक देखें'
        }
      },
      fr: {
        translation: {
          ambName: 'Dr Pankaj Sharma',
          ambDesignation1: 'Ambassadeur de l\'Inde au Mexique',
          ambDesignation2: 'Haut-Commissaire de l\'Inde au Belize',
          ambProfileBtn: 'Profil de l\'Ambassadeur',
          ambHeading: 'Ambassadeur de l\'Inde au Mexique et Haut-Commissaire de l\'Inde au Belize',
          ambPara1: 'L’Ambassadeur Pankaj Sharma, diplomate de carrière, appartient à la promotion 1991 du Service extérieur indien. Il a pris ses fonctions comme Ambassadeur de l’Inde au Mexique le 9 février 2022. Avant cette affectation, il était Ambassadeur/Représentant permanent de l’Inde auprès de la Conférence du désarmement à Genève, Suisse.',
          ambPara2: 'L’Ambassadeur Sharma possède plus de trois décennies d’expérience dans la diplomatie indienne couvrant les affaires politiques, de sécurité, de désarmement, géostratégiques, économiques et commerciales, ainsi que les partenariats de développement de l’Inde avec d’autres pays.',
          ambPara3: 'Il est titulaire d’un doctorat en gestion/technologie de l’information et d’un master en technologie de gestion et systèmes de l’Institut indien de technologie de Delhi. Il a été professeur invité au département des systèmes d’information de gestion de la Krannert School of Management, Université Purdue, États-Unis, de 2001 à 2002.',
          viewMore: 'Voir plus'
        }
      }
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });


  return (
    <div className="my-20">
      <div className="max-w-6xl mx-auto ">
        <div className="flex gap-10 items-center justify-between h-[500px] max-h-[700px]">
          {/* Left Card */}
          <div className="bg-gradient-to-b from-blue-900 to-blue-800 rounded-3xl p-3 w-[900px] max-w-[1000px]">
            <div className="">
              <img
                src={ambasa}
                alt="Dr. Pankaj Sharma"
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>

            <div className="text-white text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <h2 className="text-2xl font-bold">Dr. Pankaj Sharma</h2>
                <CheckCircle className="text-green-400" size={24} fill="currentColor" />
              </div>

              <p className="text-blue-200 text-sm mb-2">Ambassador of India to Mexico</p>
              <p className="text-blue-200 text-sm mb-6">High Commissioner of India to Belize</p>

              <button className="bg-white text-blue-900 px-6 py-3 rounded-full font-semibold flex items-center gap-2 mx-auto hover:bg-gray-100 transition">
                <User size={20} />
                Ambassador Profile
              </button>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-between h-full">
            <div>
              <h1 className="text-4xl font-semibold text-[#1C2B78] mb-6">
                Ambassador of India to Mexico & High Commissioner of India to Belize
              </h1>

              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Ambassador Pankaj Sharma, a career diplomat, belongs to the 1991 Batch of the Indian Foreign Service. He took charge as the Ambassador of India to Mexico on 9th February, 2022. Prior to his current assignment in Mexico, he was the Ambassador/Permanent Representative of India to the Conference on Disarmament in Geneva, Switzerland.
                </p>

                <p>
                  Ambassador Sharma has over three decades of rich experience in the gamut of Indian diplomacy, covering political, security, disarmament, geo-strategic, economic & commercial affairs, and India's development partnerships with other countries.
                </p>

                <p>
                  He holds a Ph.D. in Management/Information Technology and a Master of Technology in Management and Systems from the Indian Institute of Technology, Delhi. He was a Visiting Faculty Member at the Department of Management Information Systems at the Krannert School of Management, Purdue University, USA from 2001-2002.
                </p>
              </div>
            </div>

            <button className="mt-6 text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all ">
              View More <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ambassador;