import React from "react";
import { useLang } from "../context/LangContext";

import ft from "../assets/Home/ft.png";
import gov from "../assets/Home/gov.png";
import fb from "../assets/Home/fb.png";
import g from "../assets/Home/g.png";
import insta from "../assets/Home/insta.png";
import x from "../assets/Home/x.png";
import ln from "../assets/Home/ln.png";
import at from "../assets/Home/at.png";
import phone from "../assets/Home/phone.png";
import { useTheme } from "../hooks/useTheme";

const Footer = () => {
  const { t } = useLang();
  const { theme, setTheme } = useTheme();
  return (
    <footer
      className="flex w-full justify-center items-center py-[70px] mt-[400px]"
      role="contentinfo"
      aria-label={t("footerAriaLabel")}
    >
      <div className={`flex pt-[200px] pb-[50px] w-[90%] bg-[var(--footerbgcolor)] rounded-[40px] ${theme=== 'light' ? 'shadow-[0_20px_30px_#4976E766]' : ''} relative justify-center items-center px-[70px]`}>
        {/* Newsletter Section */}
        <section
          className="flex md:w-[65%] xl:w-[65%] bg-[#1C2B78] rounded-[24px] w-[90%] absolute md:top-[-60%]  xl:top-[-60%] top-[-30%] py-16"
          aria-labelledby="newsletter-heading"
        >
          <div className="flex w-full justify-between items-center px-[50px] ">
            <div className=" w-[40%] relative justify-center items-center md:flex xl:flex hidden" aria-hidden="true">
              <img src={ft} alt="" className="scale-[1.2] absolute bottom-[-100px]" />
            </div>

            <div className="flex flex-col md:w-[60%] xl:w-[60%] justify-self-end self-end gap-4">
              <h2 id="newsletter-heading" className="text-white font-[600] md:text-[34px] xl:text-[34px] text-[24px]">
                {t("newsletterTitle")}
              </h2>

              <div className="flex" aria-label={t("newsletterFormAria")}>
                <div className="flex border border-white rounded-[40px] h-[50px] w-[80%] md:min-w-[300px] xl:min-w-[300px] mt-[20px]">
                  <input
                    type="email"
                    placeholder={t("newsletterPlaceholder")}
                    className="bg-transparent outline-none px-4 text-white w-[80%] rounded-l-[40px]"
                    aria-required="true"
                  />
                  <button
                    type="submit"
                    className="bg-white text-[#1C2B78] rounded-r-[40px] px-6 flex justify-center items-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label={t("newsletterBtnAria")}
                  >
                    {t("newsletterBtn")}
                  </button>
                </div>
              </div>

              <p className="md:text-[14px] xl:text-[14px] font[400] text-[#FFFFFF] text-[10px]">{t("newsletterDesc")}</p>
            </div>
          </div>
        </section>

        {/* Footer Links Section */}
        <div className="flex flex-col justify-between w-full items-center">
          <div
            className="flex justify-between w-full items-start flex-wrap"
            role="navigation"
            aria-label={t("footerNavAria")}
          >
            {/* Embassy Info */}
            <div className="c1 flex flex-col gap-4">
              <div className="flex justify-center items-center gap-4">
                <div className="" aria-label={t("embassyInfoAria")}>
                  <img src={gov} alt={t("govAlt")} />
                </div>
                <div className="flex flex-col">
                  <p className="text-[var(--headerbgcolorreverse)] text-[18px] font-[500]">{t("embassyHindi")}</p>
                  <p className="text-[var(--headerbgcolorreverse)] text-[18px] font-[400]">{t("embassyEng")}</p>
                  <p className="text-[var(--headerbgcolorreverse)] text-[18px] font-[500]">{t("highComm")}</p>
                </div>
              </div>

              <div className="flex flex-col text-[var(--headertextcolor)] text-[14px] font-[300] items-start justify-start">
                <p>{t("workingHours")}</p>
                <p>{t("telephone")}</p>
              </div>

              {/* Social Media */}
              <div
                className="flex justify-start items-center gap-4 mt-2"
                role="navigation"
                aria-label={t("socialLinksAria")}
              >
                <a href=""><img src={fb} alt="Facebook" /></a>
                <a href=""><img src={insta} alt="Instagram" /></a>
                <a href=""><img src={g} alt="Google" /></a>
                <a href=""><img src={x} alt="X (Twitter)" /></a>
                <a href=""><img src={ln} alt="LinkedIn" /></a>
              </div>
            </div>

            {/* Useful Links */}
            <div className="c2 flex flex-col gap-4" aria-label={t("usefulLinksAria")}>
              <div className="text-[var(--headertextcolor)] text-[16px] font-[700]">{t("linksTitle")}</div>
              <div className="flex flex-col gap-2 text-[var(--greytext)] text-[14px] font-[400]">
                <a href="">{t("linkHome")}</a>
                <a href="">{t("linkVisa")}</a>
                <a href="">{t("linkAnnouncements")}</a>
                <a href="">{t("linkPressReleases")}</a>
              </div>
            </div>

            {/* Location */}
            <div className="c3 flex flex-col gap-4" aria-label={t("locationAria")}>
              <div className="text-[var(--headertextcolor)] text-[16px] font-[700]">{t("locationTitle")}</div>
              <div className="flex flex-col gap-2 text-[var(--greytext)] text-[14px] font-[400]">
                <a href="">{t("addressLine1")}</a>
                <a href="">{t("addressLine2")}</a>
                <a href="">{t("addressLine3")}</a>
              </div>
            </div>

            {/* Contact */}
            <div className="c4 flex flex-col gap-4" aria-label={t("contactAria")}>
              <div className="text-[var(--headertextcolor)] text-[16px] font-[700]">{t("contactTitle")}</div>
              <div className="flex flex-col gap-2 text-[var(--greytext)] text-[14px] font-[400]">
                <a href="" className="flex items-center justify-start gap-2">
                  <img src={phone} alt="" />
                  <p>{t("contactPhone")}</p>
                </a>
                <a href="" className="flex items-center justify-start gap-2">
                  <img src={at} alt="" />
                  <p>{t("contactEmail")}</p>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex gap-4 md:flex-row xl:flex-row flex-col w-full justify-between items-center pt-[30px] mt-[30px] border-t-[1px] border-[#DFDFDF]">
            <div className="text-[var(--headertextcolor)] text-[14px] font-[300]">{t("footerCopyright")}</div>

            <div className="flex md:flex-row xl:flex-row flex-col justify-center items-center gap-4 text-[var(--headertextcolor)] text-[14px] font-[500]">
              <a href="">{t("privacyPolicy")}</a>
              <a href="">{t("terms")}</a>
              <a href="">{t("legal")}</a>
              <a href="">{t("sitemap")}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
