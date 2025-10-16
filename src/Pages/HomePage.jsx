import Footer from "../components/Footer";
import AccordionSections from "../components/Home/AccordionSections";
import Initiatives from "../components/Home/Initiatives";
import News from "../components/Home/News";
import OverlappingCarousel from "../components/Home/OverlappingCarousel";
import PressRelease from "../components/Home/PressRelease";
import Sponsors from "../components/Home/Sponsors";
import Welcome from "../components/Home/Welcome";
import { useTheme } from "../hooks/useTheme";

const HomePage = () => {
  const { theme, setTheme } = useTheme();
  return (
    <div className="text-[var(--textcolor)] bg-[var(--bgcolor)]">
      {/* <div className="flex">
        <div
          className=""
          onClick={() => {
            setTheme("light");
          }}
        >
          light
        </div>
        <div
          className=""
          onClick={() => {
            setTheme("dark");
          }}
        >
          dark
        </div>
      </div> */}
      {/* Stack your components here */}
      <div className="flex flex-col w-full justify-center align-middle items-center">
     <OverlappingCarousel />
        
        <Welcome/>
        <News/>
   <AccordionSections />
<Initiatives/>
<PressRelease/>
<Sponsors/>
<Footer/>
      </div>
    </div>
  );
};
export default HomePage;
