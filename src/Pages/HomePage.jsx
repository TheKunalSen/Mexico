
import News from "../components/Home/News";
import { useTheme } from "../hooks/useTheme";

const HomePage = () => {
  const { theme, setTheme } = useTheme();
  return (
    <div>



        {/* <div className="" onClick={()=>{
            setTheme("light")
        }}>light</div>
        <div className="" onClick={()=>{
            setTheme("dark")
        }}>dark</div> */}
        <News/>

    </div>
  );
};
export default HomePage;
