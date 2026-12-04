import React, { useContext } from 'react'
import {AppContext} from '../context/AppContext'

 export const MyAppointments = () => {
  const{doctors}=useContext(AppContext);
  return (
    <div className='flex flex-col w-full max-w-[80rem] justify-center mx-auto'>
    <p className='pb-3 mt-12 font-medium text-zinc-700 border-b '>My Appoinment</p>
    <div>
    { doctors.slice(0,2).map((item,index)=>(
      <div className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b' key={index}>
      <div>
        <img className='w-32 bg-indigo-50' src={item.image} alt="" />
      </div>
      <div className='flex-1 text-sm text-zinc-600'>
        <p className='text-neutral-800 font-semibold'>{item.name}</p>
        <p>{item.speciality}</p>
        <p className='text-zinc-700 font-medium mt-1'>Address:</p>
        <p className='text-xs'>{item.address.line1}</p>
        <p className='text-xs'>{item.address.line2}</p>
        <p className='text-xs mt-1'><span className='text-sm text-neutral-700 font-medium'>Date & Time:</span>24, july,2925 | 8:30 PM</p>
        <p></p>
      </div>
      {/* this create div for responsive make  */}
      <div></div>
      <div className='flex flex-col justify-end '>
         <button onClick={ ()=>Setisedit(false)}  className="border-2 mt-1.5 hover:bg-blue-500 hover:text-white py-1 px-8 rounded-2xl cursor-pointer "> Pay Online </button>
         <button onClick={ ()=>Setisedit(false)}  className="border-2 mt-1.5 hover:bg-red-600 hover:text-white py-1 px-8 rounded-2xl cursor-pointer ">Cancel appointment </button>
     
      </div>

      </div>
    ))}
    </div>
      
    </div>
  )
}

// export default MyAppointments
