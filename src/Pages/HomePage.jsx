import AccordionSections from "../components/Home/AccordionSections";
import OverlappingCarousel from "../components/Home/OverlappingCarousel";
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
        <AccordionSections />
      </div>
    </div>
  );
};
export default HomePage;
