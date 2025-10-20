import React, { useEffect } from "react";
import { CheckCircle, User, ArrowRight } from "lucide-react";
import { useLang } from "../../context/LangContext";
import ambassadorImg from "../../assets/Ambassador.png";

function Ambassador() {
  const { t } = useLang();

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <section
      className="my-20 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "var(--bgcolor)" }}
      aria-labelledby="ambassador-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* ✅ Responsive Flex Layout */}
        <div className="flex flex-col lg:flex-row gap-10 items-center justify-between lg:h-[500px] lg:max-h-[700px]">
          
          {/* Left Card */}
          <article
            className="rounded-3xl p-3 w-full lg:w-[900px] max-w-[1000px]"
            style={{
              background: `linear-gradient(to bottom, var(--ambassador-card-gradient-start), var(--ambassador-card-gradient-end))`,
            }}
            aria-label={t("ambassadorCardLabel")}
          >
            <div>
              <img
                src={ambassadorImg}
                alt={t("ambassadorImageAlt")}
                className="w-full h-auto object-cover rounded-3xl"
                loading="lazy"
              />
            </div>

            <div
              className="text-center mt-6"
              style={{ color: "var(--ambassador-name-text)" }}
            >
              <div className="flex items-center justify-center gap-2 mb-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-bold">{t("ambassadorName")}</h2>
                <CheckCircle
                  size={22}
                  fill="currentColor"
                  style={{ color: "var(--ambassador-check-icon)" }}
                  aria-label={t("verifiedProfile")}
                />
              </div>

              <p
                className="text-sm mb-2"
                style={{ color: "var(--ambassador-title-text)" }}
              >
                {t("ambassadorTitle1")}
              </p>
              <p
                className="text-sm mb-6"
                style={{ color: "var(--ambassador-title-text)" }}
              >
                {t("ambassadorTitle2")}
              </p>

              <a
                href="#ambassador-profile"
                className="px-5 sm:px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 mx-auto transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 w-fit text-sm sm:text-base"
                style={{
                  backgroundColor: "var(--ambassador-button-bg)",
                  color: "var(--ambassador-button-text)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    "var(--ambassador-button-hover)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    "var(--ambassador-button-bg)")
                }
                aria-label={t("viewProfileAria")}
              >
                <User size={18} aria-hidden="true" />
                {t("ambassadorProfileButton")}
              </a>
            </div>
          </article>

          {/* Right Content */}
          <article className="flex flex-col justify-between h-full w-full lg:w-auto">
            <div>
              <h1
                id="ambassador-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6 text-center lg:text-left"
                style={{ color: "var(--mainheadingtext)" }}
              >
                {t("ambassadorHeading")}
              </h1>

              <div
                className="space-y-4 leading-relaxed text-sm sm:text-base text-center lg:text-left"
                style={{ color: "var(--ambassador-description-text)" }}
                role="region"
                aria-label={t("ambassadorBioRegion")}
              >
                <p>{t("ambassadorBio1")}</p>
                <p>{t("ambassadorBio2")}</p>
                <p>{t("ambassadorBio3")}</p>
              </div>
            </div>

            <a
              href="#full-biography"
              className="mt-6 font-semibold flex items-center justify-center lg:justify-start gap-2 hover:gap-3 transition-all hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded w-fit mx-auto lg:mx-0 text-sm sm:text-base"
              style={{ color: "var(--ambassador-viewmore-text)" }}
              aria-label={t("viewMoreAria")}
            >
              {t("viewMore")}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Ambassador;
