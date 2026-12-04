import {Banner} from "../components/Banner"
import { Header } from "../components/Header"
import Specialitymenu from "../components/Specialitymenu"
import Topdoctor from "./Topdoctor"

export const Homes=()=>{
    return(
      
       <div>
       {/* THAT IS MAIN HEADER SECTION LIKE HOME MENU SHOW FIRST  */}
       <Header/>

        {/* this is doctor logo section desing  */}
        
{/* Top doctor ot api related doctor section start this line of  */}
{/* this line of code of component is to click show speciallist of type of doctor details 
SPECILIST DOCTOR SHOW 
*/}
<Specialitymenu/>

       
       
{/* THIS SECTION IS COMPONENT LINE OF CODE IS IMPORTED */}
<Topdoctor/>
{/* THIS US BANNER COMPONENT SECTION  */}
<Banner/>

{/* SOME REMAIN PART IS DESING */}
<div className="ml-2">
<h1 className="uppercase w-full max-w-[80rem] mx-auto mt-10 "> why choose us</h1>
    <div className="flex flex-wrap w-full max-w-[80rem] mx-auto gap-2 sm:flex sm:flex-wrap  mt-10 ">
    
        <div className=" border-sky-100 border-r-2 shadow-xl hover:bg-blue-400 hover:scale-105 transition-all duration-300 bg-white">
            <h1 className="uppercase  font-bold ml-2  mt-5  mb-1.5">Efficiency </h1>
            <p className=" ml-2 mb-5">Streamlined appointment scheduling <br /> that fits into your busy lifestyle.</p>
        </div>
        <div className=" border-sky-100 border-r-2 shadow-xl hover:bg-blue-400 hover:scale-105 transition-all duration-300 bg-white">
            <h1 className="uppercase font-bold ml-2  mt-5  mb-1.5 ">convenience </h1>
            <p className=" ml-2 mb-5">Access to a network of trusted <br /> healthcare professionals in your area</p>
        </div>
        <div className=" border-sky-100 border-r-2 shadow-xl hover:bg-blue-400 hover:scale-105 transition-all duration-300 bg-white">
            <h1 className="uppercase  font-bold ml-2  mt-5 mb-1.5">personalization </h1>
            <p className=" ml-2 mb-5"> Tailored recommendations and remainders to <br /> help you stay on top of your health</p>
        </div>
    </div>
</div>



          </div>


    )
}