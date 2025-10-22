import React from "react";
import s1 from "../../assets/Home/s1.png";
import s2 from "../../assets/Home/s2.png";
import s3 from "../../assets/Home/s3.png";
import s4 from "../../assets/Home/s4.png";
import s5 from "../../assets/Home/s5.png";
import s6 from "../../assets/Home/s6.png";
import { useLang } from "../../context/LangContext"; // adjust the import path if needed

const Sponsors = () => {
  const { t } = useLang();

  const sponsorLogos = [
    { src: s1, alt: t("sponsor1Alt") },
    { src: s2, alt: t("sponsor2Alt") },
    { src: s3, alt: t("sponsor3Alt") },
    { src: s4, alt: t("sponsor4Alt") },
    { src: s5, alt: t("sponsor5Alt") },
    { src: s6, alt: t("sponsor6Alt") },
  ];

  return (
    <div
      className="flex justify-center items-center bg-[var(--headerbgcolor)] p-8 gap-8 flex-wrap"
      aria-label={t("sponsorsSectionLabel")}
    >
      {sponsorLogos.map((logo, index) => (
        <img
          key={index}
          src={logo.src}
          alt={logo.alt}
          className="h-16 mr-4"
          loading="lazy"
        />
      ))}
    </div>
  );
};

export default Sponsors;
