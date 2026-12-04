import React from 'react'
// import { NavLink } from 'react-router-dom';
import {useNavigate} from 'react-router-dom';


export const Error = () => {
    const navigator=useNavigate();
 


  return (
    <div className='w-full  max-w-[180rem]  mx-auto'>
    <div className=' flex flex-col justify-center w-full rounded-lg h-screen text-center'>
        <h1 className='text-9xl font-bold animate-bounce z-10'>404</h1>
        
      {/* SVG Wave Behind
       NOW USING THE SVG THAT IS TURN OFF THE ALL THE BUTTON WORKING 
       THAN YOU WANT  TO MAKE RUN USIGN THE :pointer-events-none
       */}

      <svg
        className="absolute -bottom-30 left-0 w-full h-screen pointer-events-none"
        viewBox="0 0 1440 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          fill="#3b82f6" 
          fillOpacity="0.5" 
          d="M0,160L40,170.7C80,181,160,203,240,213.3C320,224,400,224,480,192C560,160,640,96,720,101.3C800,107,880,181,960,224C1040,267,1120,277,1200,256C1280,235,1360,181,1400,154.7L1440,128V320H0Z"
        />
      </svg>
        <h1 className='text-2xl'>Sorry! Page not found</h1>
        <p className='text-xl'>
            Oops! It seems like the page you're trying to access doesn't exist. <br />
            If you believe there's an issue, feel free to report if and we'll <br />
            look into it.
        </p>
        <div >
        
  <button onClick={()=>navigator("/")}  className="border-2 px-6 py-2 rounded-2xl ml-2 cursor-pointer hover:scale-105 transition-all duration-300 bg-white gap-3 hover:bg-black hover:text-white capitalize hover:border-hidden ">
    return home
  </button>



  <button onClick={()=>navigator("/contact")} className="border-2 px-6 py-2 rounded-2xl ml-2 cursor-pointer hover:scale-105 transition-all duration-300 bg-white gap-3 capitalize hover:bg-black hover:text-white hover:border-hidden ">
    report problem
  </button>


        </div>
    </div>
      
    </div>
  )
}


