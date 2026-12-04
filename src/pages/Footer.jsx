import { NavLink } from "react-router-dom"
import { assets } from "../assets/assets"

export const Footerbar=()=>{
    return(
        <>
        <footer className=" flex flex-wrap w-full max-w-[80rem] mx-auto gap-7  mt-10 ">
        {/* <div className=" flex flex-wrap w-full max-w-[80rem] mx-auto gap-2 sm:flex sm:flex-wrap  mt-10 "> */}
        {/* <div className="flex flex-wrap gap-2 mt-10 w-full max-w-[180] justify-between mr-auto"> */}
          
          {/* that is left section */}
            <div className="w-full md:w-1/2 lg:w-1/3">
         <img  src={assets.logo} alt=""  className="max-h-7 "/>
            <p className=" max-w-96 text-sm text-zinc-600 sm:text-sm lg:text-xl ml-3 ">welcome to Prescripto, your trusted partner in managing your healthcare needs converniently and efficient. At Presscripto, we understand the challenges individuals face when it comes to shceduling doctor appointments and managing their heath records </p>
            </div>

            {/* that is right section  */}
          
            <div className=" w-full md:w-1/2 lg:w-1/3  flex flex-row gap-20">
            <div>
                <p className="font-bold uppercase mb-2">company</p>
                <p className="cursor-pointer hover:text-white hover:bg-black   text-zinc-600 "> <NavLink to="/">  Home</NavLink></p>    
                <p className="cursor-pointer hover:text-white hover:bg-black  text-zinc-600 "> <NavLink to="/about">  About us</NavLink></p>
                <p className="cursor-pointer hover:text-white hover:bg-black   text-zinc-600"> <NavLink to="/delivery">  Delivery</NavLink></p>
                <p className="cursor-pointer hover:text-white hover:bg-black  text-zinc-600 "> <NavLink to="/Privacy">  Privacy Policy</NavLink></p>
               </div>


               <div>
                <h1 className=" text-sm  font-bold uppercase"> get in touch</h1>
                <p className=" text-sm  text-zinc-600">+916200979457</p>
                <p className=" text-sm text-zinc-600 ">sanjaymahato3217@gmail.com</p>
               </div>
               </div>
               
              
        </footer>
        <h1 className=" text-center capitalize font-bold mt-10">Created By 2026 @Mr.Sanjay Mahato</h1>
        </>

    )
}