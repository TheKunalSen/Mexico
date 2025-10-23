import React from "react";
import makein from "../../assets/Home/makein.png";
import Ellipse1217 from "../../assets/Home/Ellipse1217.png";
import Ellipse1218 from "../../assets/Home/Ellipse1218.png";
import ellip from "../../assets/Home/ellip.png";
import { useLang } from "../../context/LangContext"; // ✅ Import LangContext

// ✅ Initiative Card (unchanged layout)
const InitiativeCard = ({ image, title, description, link }) => {
  const { t } = useLang(); // ✅ translation hook
  return (
    <article
      className="w-72 bg-[var(--news-card-bg)] shadow-[0px_4px_10px_rgba(0,0,0,0.05)] overflow-hidden"
      role="region"
      aria-labelledby={`${title.replace(/\s+/g, "-").toLowerCase()}-title`}
    >
      <div className="flex justify-center items-center p-6 border-b-[1px] border-[#CCD3D8] mb-3">
        <img
          src={image}
          alt={`${title} logo`}
          className="w-24 h-24 object-contain rounded-full shadow-sm"
        />
      </div>

      <div className="px-6 pb-6 flex flex-col justify-between">
        <h3
          id={`${title.replace(/\s+/g, "-").toLowerCase()}-title`}
          className="text-[var(--mainheadingtext)] font-[500] text-[16px] mb-2"
        >
          {title}
        </h3>
        <p
          className="text-[var(--greytext)] text-[14px] font-[400] leading-relaxed mb-4"
          aria-label={`Description of ${title}`}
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
          {/** ✅ Use translation for 'Read More' */}
          {t("readMore")}{" "}
          <span className="text-[var(--secondaryheadingtext)]">→</span>
        </a>
      </div>
    </article>
  );
};

const Initiatives = () => {
  const { t } = useLang(); // ✅ translation hook

  const initiatives = [
    {
      image: makein,
      title: t("makeInIndiaTitle"),
      description: t("makeInIndiaDescription"),
      link: "/home/makein.png",
    },
    {
      image: Ellipse1217,
      title: t("mannKiBaatTitle"),
      description: t("mannKiBaatDescription"),
      link: "/home/makein.png",
    },
    {
      image: Ellipse1218,
      title: t("harGharTirangaTitle"),
      description: t("harGharTirangaDescription"),
      link: "/home/makein.png",
    },
    {
      image: ellip,
      title: t("upTradeShowTitle"),
      description: t("upTradeShowDescription"),
      link: "/home/makein.png",
    },
  ];

  return (
    <section
      className="w-full bg-[var(--ini_bg)] py-[50px]"
      aria-labelledby="initiatives-heading"
    >
      <div className="flex flex-col justify-center items-center">
        <p className="text-[var(--secondaryheadingtext)] font-[500] text-[18px]">
          {t("moreDevelopment")}
        </p>
        <h1 className="text-[var(--mainheadingtext)] font-[700] text-[36px]">
          {t("indianGovernmentInitiatives")}
        </h1>

        <div
          className="flex flex-wrap justify-center mt-10 gap-6"
          role="list"
          aria-label={t("initiativesListAria")}
        >
          {initiatives.map((item, index) => (
            <InitiativeCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Initiatives;
