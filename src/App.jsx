
import {Route, Routes} from "react-router-dom"
import { Homes } from "./pages/Home"
import { About } from "./pages/About"
import { Alldoctor } from "./pages/AllDoctor"
import { Contact } from "./pages/Contact"
import { Navbar } from "./components/Navbar"
import { Footerbar } from "./pages/Footer"
import {Login} from "./pages/Login"
import {MyAppointments} from "./pages/MyAppointments"
import {Appointment} from "./pages/Appointment"
import {MyProfile} from "./pages/MyProfile"
import Doctors from "./components/Doctors"
import {CreateAccount} from "./pages/CreateAccount"
import { Error } from "./pages/Error"
import { useEffect, useState } from "react"
import { Loader } from "./components/Loader"
// import Doctors from "./components/Doctors"

export const App=()=>{
// create a loding page to take some time that using 
const [loading,setloding]=useState(true);

//simulate loading page(fatching the data/ image loading)
useEffect(()=>{
  setTimeout(()=>{
    setloding(false);
  },2000);  // take 2 second 
},[]);

if(loading) return<Loader/>

  return(
    <>
   
     <Navbar/>

     {/* THIS IS NOT VISIBLE ON WEBPAGE  
     THAT IS ONLY PROVIDE ROUTE OR DEDIRECT LIKE ANCHOR TAG (LINK) */}
      <Routes>
        <Route path="/" element={<Homes/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/alldoctor" element={<Alldoctor/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path='/doctors/:speciality' element={<Doctors/>} />
        <Route path="/createaccount" element={<CreateAccount/>}/>
        <Route path="/my-appointments" element={<MyAppointments/>}/>
        <Route path="/appointment/:id" element={<Appointment/>}/>
        <Route path="/my-profile" element={<MyProfile/>}/>
        <Route path="*" element={<Error/>}/>
      
      </Routes>
    <Footerbar/>
  
    </>
  )
}