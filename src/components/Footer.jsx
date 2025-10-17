import React from "react";
import ft from "../assets/Home/ft.png";
import gov from "../assets/Home/gov.png";
import fb from "../assets/Home/fb.png";
import g from "../assets/Home/g.png";
import insta from "../assets/Home/insta.png";
import x from "../assets/Home/x.png";
import ln from "../assets/Home/ln.png";
import at from "../assets/Home/at.png";
import phone from "../assets/Home/phone.png";

const Footer = () => {
  return (
    <footer className="flex w-full justify-center items-center py-[70px] mt-[400px]" role="contentinfo"
      aria-label="Website footer with contact information and links">
      <div className="flex pt-[200px] pb-[50px] w-[90%] bg-white rounded-[40px] shadow-[0_20px_30px_#4976E766] relative justify-center items-center px-[70px]">
        <section className="flex w-[65%] bg-[#1C2B78] rounded-[24px]  absolute top-[-60%] py-16"  aria-labelledby="newsletter-heading">
          <div className="flex w-full justify-between items-center px-[50px]">
            <div className="flex w-[40%] relative justify-center items-center " aria-hidden="true">
              <img
                src={ft}
                alt=""
                className="scale-[1.2] absolute bottom-[-100px]"
              />
            </div>
            <div className="flex flex-col w-[60%] justify-self-end self-end gap-4">
              <h2 className="text-white font-[600] text-[34px]">
                Subscribe to our newsletter to Stay Connected with the Embassy
              </h2>
              <div className="flex" aria-label="Newsletter subscription form">
                <div className="flex border border-white rounded-[40px] h-[50px] w-[400px] mt-[20px]">
                  <input
                    type="text"
                    placeholder="Enter your email address"
                    className="bg-transparent outline-none px-4 text-white w-[80%] rounded-l-[40px]"
                    aria-required="true"
                  />
                   <button
                    type="submit"
                    className="bg-white text-[#1C2B78] rounded-r-[40px] px-6 flex justify-center items-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label="Subscribe to the newsletter"
                  >
                    Subscribe
                  </button>
                </div>
              </div>
              <p className="text-[14px] font[400] text-[#FFFFFF]">
                Subscribe to our newsletter for the latest updates on consular
                services, events, and important announcements from the Embassy
                of India in Mexico.
              </p>
            </div>
          </div>
        </section>

        <div className="flex flex-col justify-between w-full  items-center ">
          <div className="flex justify-between w-full items-start" role="navigation"
            aria-label="Footer navigation links">
            <div className="c1 flex flex-col gap-4">
              <div className="flex justify-center items-center gap-4">
                <div className="" aria-label="Embassy information">
                  <img src={gov}  alt="Government of India emblem" className="" />
                </div>
                <div className="flex flex-col">
                  <p className="text-[#1C2B78] text-[18px] font-[500]">
                    भारत का दूतावास, मेक्सिको सिटी
                  </p>
                  <p className="text-[#1C2B78] text-[18px] font-[400]">
                    Embassy of India Mexico City
                  </p>
                  <p className="text-[#1C2B78] text-[18px] font-[500]">
                    High Commission of India to Belize
                  </p>
                </div>
              </div>
              <div className="flex flex-col text-[#595656] text-[14px] font-[300] items-start justify-start">
                <p>Working Hours : 09:00 - 17:30 hours (Monday to Friday)</p>
                <p>
                  Telephones : 5531-1002/1050/4636/6638, 5545-1491, 5203-4803
                </p>
              </div>
              <div className="flex justify-start items-center gap-4 mt-2"  role="navigation"
                aria-label="Social media links">
<a href=""><img src={fb} alt="" /></a>
 <a href=""><img src={insta} alt="" /></a>
                <a href=""><img src={g} alt="" /></a>
                <a href=""><img src={x} alt="" /></a>
               
                <a href=""><img src={ln} alt="" /></a>
              </div>
            </div>
            <div className="c2 flex flex-col gap-4" aria-label="Useful links">
              <div className="text-[#000000] text-[16px] font-[700] ">Links</div>
              <div className="flex flex-col gap-2 text-[#3A3A3A] text-[14px] font-[400]">
                <a href="">Home</a>
                <a href="">Visa Appoinment</a>
                <a href="">Announcements</a>
                <a href="">Press Releases</a>
              </div>
            </div>
            <div className="c3 flex flex-col gap-4"  aria-label="Embassy location">

<div className="text-[#000000] text-[16px] font-[700] ">Location</div>
              <div className="flex flex-col gap-2 text-[#3A3A3A] text-[14px] font-[400]">
                <a href="">Musset 325, Colonia Polanco,</a>
                <a href="">Delegacion Miguel Hidalgo,</a>
                <a href="">C.P.11550, Mexico D.F.</a>
              
              </div>

            </div>
            <div className="c4 flex flex-col gap-4" aria-label="Contact details">


                <div className="text-[#000000] text-[16px] font-[700] ">Contact</div>
              <div className="flex flex-col gap-2 text-[#3A3A3A] text-[14px] font-[400]">
                <a href="" className="flex items-center justify-start gap-2"><img src={phone} alt="" /><p>554-847-7539</p></a>
                <a href="" className="flex items-center justify-start gap-2"><img src={at} alt="" /><p>com.mexico@mea.gov.in</p></a>
              
              
              </div>
            </div>
          </div>
          <div className="flex   w-full justify-between items-center pt-[30px] mt-[30px] border-t-[1px] border-[#DFDFDF]">
<div className="text-[#3A3A3A] text-[14px] font-[300]">© 2025 High Commission of India to Belize. All rights reserved.</div>

<div className="flex justify-center items-center gap-4 text-[#3A3A3A] text-[14px] font-[500]">
<a href="">Privacy Policy</a>
<a href="">Terms of Use</a>
<a href="">Legal</a>
<a href="">Site Map</a>

</div>

          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
