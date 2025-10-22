import React from "react";
import pdf from "../../assets/Home/PDF-icon.gif.png";
import { useLang } from "../../context/LangContext"; // adjust path as needed

const PressRelease = () => {
  const { t } = useLang();

  const releases = [
    {
      title: t("press1"),
      new: true,
      pdf: true,
    },
    {
      title: t("press2"),
      new: false,
      pdf: true,
    },
    {
      title: t("press3"),
      new: false,
      pdf: false,
    },
    {
      title: t("press4"),
      new: false,
      pdf: true,
    },
    {
      title: t("press5"),
      new: false,
      pdf: true,
    },
    {
      title: t("press6"),
      new: false,
      pdf: false,
    },
    {
      title: t("press7"),
      new: false,
      pdf: true,
    },
    {
      title: t("press8"),
      new: false,
      pdf: false,
    },
    {
      title: t("press9"),
      new: false,
      pdf: true,
    },
    {
      title: t("press10"),
      new: false,
      pdf: false,
    },
    {
      title: t("press11"),
      new: false,
      pdf: true,
    },
    {
      title: t("press12"),
      new: false,
      pdf: false,
    },
  ];

  return (
    <section
      className="bg-[var(--headerbgcolor)] py-[200px] flex flex-col items-center justify-center w-full"
      aria-labelledby="press-release-heading"
      aria-describedby="press-release-subtitle"
    >
      {/* Section Header */}
      <div className="text-center mb-6">
        <h3
          id="press-release-subtitle"
          className="text-[var(--secondaryheadingtext)] font-[500] text-[18px]"
        >
          {t("spotlight")}
        </h3>
        <h1
          id="press-release-heading"
          className="text-[var(--mainheadingtext)] font-[700] text-[36px]"
        >
          {t("pressRelease")}
        </h1>
      </div>

      {/* Scrollable Card */}
      <div
        className="overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.1)] rounded-[25px] p-12 bg-[var(--pressrelease)] md:w-[70%]"
        role="region"
        aria-label={t("pressListLabel")}
      >
        <div
          className="w-[100%] md:w-[100%] bg-[var(--pressrelease)] overflow-y-auto max-h-[400px] scrollbar-hide"
          role="list"
          tabIndex={0}
          aria-label={t("scrollablePressList")}
        >
          <ul className="space-y-4 text-[var(--headerbgcolorreverse)] text-sm leading-relaxed">
            {releases.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center border-b border-gray-100 pb-2"
                role="listitem"
              >
                <a
                  href=""
                  aria-label={`${item.title}${
                    item.pdf ? `, ${t("pdfAvailable")}` : ""
                  }${item.new ? `, ${t("markedNew")}` : ""}`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--headerbgcolorreverse)] text-[15px] font-[600]">
                      {item.title}
                    </span>
                    {item.pdf && <img src={pdf} alt="PDF" />}
                    {item.new && (
                      <span
                        className="bg-yellow-200 text-black text-xs font-semibold px-2 py-0.5 rounded"
                        aria-label={t("newPress")}
                      >
                        {t("newTag")}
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
