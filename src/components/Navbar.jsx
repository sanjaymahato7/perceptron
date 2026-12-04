
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {assets} from "../assets/assets"

export const Navbar=()=>{
    const navigate=useNavigate();
    // now create the profile picture menu // WITH HELP OF SHOW THE MENU ALL IN WEBPAGE IN MOBILE 
    const[showMenu,setShowMenu]=useState();
    const[token,setToken]=useState(true); // condition is true than button is hidden nahto to false hoga to button show hoga 
    
    return (
        <header className="   w-full ">
        <div className="flex px-6 py-2 gap-2 justify-around w-full max-w-[80rem] text-balance font-bold mt-6 mx-auto">
     
            <div className="logo">
          <img onClick={()=>{navigate('/');scrollTo(0,0)}} src={assets.logo} alt="This is logo"  className="w-40 cursor-pointer"/>

                
            </div>
            <nav>
                <ul className="hidden md:flex gap-4 items-start font-medium uppercase">
                    <li className="hover:underline focus-visible:"><NavLink to="/">home</NavLink> </li>
                    <li className="hover:underline focus-visible:"><NavLink to="/alldoctor">AllDoctor </NavLink> </li>
                    <li className="hover:underline focus-visible:"><NavLink to="/about">About </NavLink> </li>
                    <li className="hover:underline focus-visible:"><NavLink to="/contact">contact  </NavLink> </li>
                    {/* <li className=" border-2 px-2.5 py-1.5 rounded-2xl bg-blue-500 text-white  hover:bg-white hover:text-black" > <button><NavLink to="/contact">Create account  </NavLink></button> </li> */}
                </ul>
            </nav>
<div className="flex items-center gap-4" >
{/* using the ternary operator to make the conditions is true than show profile pic or dropdown menu  */}
{
    token
    ? <div className="flex items-center gap-2 cursor-pointer group relative">
    <img src={assets.profile_pic} alt=""  className="w-8 rounded-full"/>
    <img src={assets.dropdown_icon} alt=""  className="w-2.5"/>

    {/* create dropdown  */}
    <div className="absolute top-0 right-0 pt-14 text-base text-gray-600 z-20 hidden group-hover:block">
        <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
        {/* to navigate the file that are not using the / slash notations */}
            <p  onClick={()=>navigate('my-profile')}   className="hover:text-black cursor-pointer">My Profile</p>
            <p  onClick={()=>navigate('my-appointments')}   className="hover:text-black cursor-pointer">My Appointment</p>
            <p  onClick={()=>setToken(false)} className="hover:text-black cursor-pointer">Logout</p>
        </div>
    </div>


    </div>
    : <button onClick={()=>navigate('/createaccount')} className="border-2 px-3 py-1.5 rounded-full bg-blue-500 text-white  hover:bg-white hover:text-black  cursor-pointer text-sm">Create Account</button>
}

{/* THIS LINE OF CODE MAKE MANU ICON OR MAKE RESPONSIVE OF THE WEBSITE EASILY  
    TO CLICK THE MENU THAN SHOW ALL THE NAVBAR OF MENU LIKE HOME ABOUTS CONTACT ALLDOCTOR
*/}
<img onClick={()=>setShowMenu(true)} className=" w-6 md:hidden" src={assets.menu_icon} alt="" />

{/* ----- MOBILE MENU ----- */}
<div className={` ${ showMenu ? 'fixed w-full' :'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
    <div className="flex items-center justify-between px-5 py-6" >
        <img className="w-36" src={assets.logo} alt="" />
        <img className="w-7" onClick={()=>setShowMenu(false)} src={assets.cross_icon} alt="" />
    </div>
    <ul className=" flex flex-col mt-5 px-5 items-center text-lg font-medium">
        <NavLink to='/'>Home</NavLink>
        <NavLink to='/alldoctor'>All Doctor</NavLink>
        <NavLink to='/about'>About</NavLink>
        <NavLink to='/contact'> CONTACT</NavLink>
    </ul>
</div>
  </div>
 </div>

<hr className="w-full max-w-[80rem] mx-auto border-t-2 border-black-400 mt-2" />
{/* <hr className="basis-full w-full max-w-[140rem] mx-auto border-t-2 border-gray-400 mt-2" /> */}

</header>
    )
} 