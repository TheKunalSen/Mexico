import React from "react";
import s1 from "../../assets/Home/s1.png"
import s2 from "../../assets/Home/s2.png"
import s3 from "../../assets/Home/s3.png"
import s4 from "../../assets/Home/s4.png"
import s5 from "../../assets/Home/s5.png"
import s6 from "../../assets/Home/s6.png"

const Sponsors = () => {

  


  return (
    <div className="flex justify-center items-center bg-white p-8 gap-8 flex-wrap ">
      <img src={s1} alt="Sponsor 1" className="h-16 mr-4" />
      <img src={s2} alt="Sponsor 2" className="h-16 mr-4" />
      <img src={s3} alt="Sponsor 3" className="h-16 mr-4" />
      <img src={s4} alt="Sponsor 4" className="h-16 mr-4" />
      <img src={s5} alt="Sponsor 5" className="h-16 mr-4" />
      <img src={s6} alt="Sponsor 6" className="h-16 mr-4" />
    </div>
  )
}
export default Sponsors