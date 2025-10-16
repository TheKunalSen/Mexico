import { useTheme } from "../hooks/useTheme";

const HomePage = () => {
  const { theme, setTheme } = useTheme();
  return (
    <div className="text-[var(--textcolor)] bg-[var(--bgcolor)]">
      <div className="flex">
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
      </div>
      {/* Stack your components here */}
    </div>
  );
};
export default HomePage;
