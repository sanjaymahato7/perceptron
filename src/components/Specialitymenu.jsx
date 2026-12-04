// import React from 'react'
import { specialityData } from '../assets/assets'
import {Link} from 'react-router-dom'
// import { useNavigate } from 'react-router-dom'

const Specialitymenu = () => {
  // const navigate=useNavigate();
  return (
    <div >
    <div className='text-center mt-10'>
     <h1 className="text-2xl text-black font-bold font-sans">Find By Speciality</h1>
            <p className=" font-medium">Simple browser through out extensive list of trusted doctors <br />
            schedule your appointment hassle-free.</p>
</div>
      <div className="flex flex-row sm:justify-center flex-wrap  w-full max-w-[60rem] mx-auto mt-10 gap-6 text-sm">
       
       { specialityData.map((item,index )=>(
        <Link onClick={()=> scrollTo(0,0)} className='flex flex-col items-center text-xs cursor-pointer  hover:translate-y-[-10px] transition-all duration-500' key={index} to={`/doctors/${item.speciality}`}>
            <img className='w-16 sm:w-24 mb-2' src={item.image} alt="" />
            <p className='text-sm'>{item.speciality}</p>
        </Link>

       )) }
       </div>       
      
    </div>
  )
}

export default Specialitymenu;
