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

  

  return (
    <section className="bg-[#E8F4FF] py-[200px] flex flex-col items-center justify-center w-full"  aria-labelledby="press-release-heading"
      aria-describedby="press-release-subtitle">
      {/* Section Header */}
      <div className="text-center mb-6">
        <h3 className="text-[var(--secondaryheadingtext)] font-[500] text-[18px]">Spotlight & Announcement</h3>
        <h1 className="text-[var(--mainheadingtext)] font-[700] text-[36px]">Press Release</h1>
      </div>

      {/* Scrollable Card */}
      <div className=" overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.1)] rounded-[25px] p-12 bg-white md:w-[70%]"  role="region"
        aria-label="List of recent press releases and announcements">
       <div className="w-[90%] md:w-[100%] bg-white  overflow-y-auto max-h-[400px] scrollbar-hide" role="list"
          tabIndex={0}
          aria-label="Scrollable list of press releases">
        <ul className="space-y-4 text-gray-700 text-sm leading-relaxed">
          {releases.map((item, index) => (
            <li
              key={index}
              className="flex justify-between items-center border-b border-gray-100 pb-2"
               role="listitem"
            >
              <a href="" aria-label={`${item.title}${
                    item.pdf ? ", PDF available" : ""
                  }${item.new ? ", marked as new" : ""}`}>
              <div className="flex items-center gap-2">
                <span className="text-[#595656] text-[15px] font-[600]">{item.title}</span>
                {item.pdf && (
                  <img src={pdf} alt="" />
                )}
                {item.new && (
                  <span className="bg-yellow-200 text-black text-xs font-semibold px-2 py-0.5 rounded" aria-label="New press release">
                    NEW
                  </span>
                )}
                
              </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
      </div>
    </section>
  );
};

export default PressRelease;
