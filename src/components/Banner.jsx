import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

 export const Banner = () => {
    const navigate=useNavigate();
    return (
        <div className='w-full'>
        <div className='flex mt-10 pt-10 gap-4 flex-row flex-wrap sm:justify-center md:p-20 justify-center  w-full rounded-lg  max-w-[80rem] bg-blue-400 m-auto hover:bg-blue-900'>
            {/* -----left side */}
            <div className='flex flex-col gap-2 justify-center font-semibold sm:text-3xl md:text-4xl lg:text-5xl text-white'>
                <div>
                    <p className='font-medium capitalize '>book appointment</p>
                    <p className='font-medium capitalize '>with 100 trusted doctors</p>
                </div>
                <div className='mt-3 '>
                    <button onClick={()=>{navigate('/createaccount');scrollTo(0,0)}} className='flex cursor-pointer items-center capitalize text-black border-2 px-8 py-3 rounded-full text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300 bg-white gap-3 hover:bg-black hover:text-white hover:border-hidden '>Create account</button>
                </div>

            </div>

            {/* --- right side */}
            <div >
                <img src={assets.appointment_img} alt="" className='w-64'/>
            </div>

        </div>
        </div>
    )
}


