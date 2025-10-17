import React from "react";
import makein from "../../assets/Home/makein.png";
import Ellipse1217 from "../../assets/Home/Ellipse1217.png";
import Ellipse1218 from "../../assets/Home/Ellipse1218.png";
const InitiativeCard = ({ image, title, description, link }) => {
  return (
     <article
      className="w-72 bg-white shadow-[0px_4px_10px_rgba(0,0,0,0.05)] overflow-hidden"
      role="region"
      aria-labelledby={`${title.replace(/\s+/g, "-").toLowerCase()}-title`}>
    <div className="w-72 bg-white   shadow-[0px_4px_10px_rgba(0,0,0,0.05)] overflow-hidden   ">
      {/* Image */}
      <div className="flex justify-center items-center p-6 border-b-[1px] border-[#CCD3D8] mb-3">
        <img
          src={image}
          alt={`${title} logo`}
          className="w-24 h-24 object-contain rounded-full shadow-sm"
        />
      </div>

      {/* Content */}
      <div className="px-6 pb-6 flex flex-col justify-between">
        <h3 className="text-[var(--mainheadingtext)] font-[500] text-[16px] mb-2">
          {title}
        </h3>
        <p className="text-[var(--greytext)] text-[14px] font-[400] leading-relaxed mb-4" aria-label={`Description of ${title}`}
>
          {description}
        </p>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--secondaryheadingtext)] font-medium text-sm hover:underline flex gap-1 focus:outline-none focus:ring-2 focus:ring-[var(--secondaryheadingtext)] rounded"
            aria-label={`Read more about ${title}`}
        >
          Read More{" "}
          <span className="text-[var(--secondaryheadingtext)]">→</span>
        </a>
      </div>
    </div>
     </article>
  );
};
const Initiatives = () => {

  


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
    <section className="w-full bg-white py-[50px]"  aria-labelledby="initiatives-heading">
      <div className="flex flex-col justify-center items-center">
        <p className="text-[var(--secondaryheadingtext)] font-[500] text-[18px]">
          More Development Endeavours
        </p>
        <h1 className="text-[var(--mainheadingtext)] font-[700] text-[36px]">
          Indian Government Initiatives
        </h1>

        <div className="flex flex-wrap justify-center mt-10 gap-6" role="list"  aria-label="List of Indian Government initiatives">
          {initiatives.map((item, index) => (
            <InitiativeCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};
export default Initiatives;
