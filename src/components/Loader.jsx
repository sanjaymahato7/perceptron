import React from 'react'

 export const Loader = () => {
  return (
     <div className="w-full h-screen bg-black grid place-items-center">
      
      <div className="relative w-60 h-60"> {/* 15rem = 60 */}
        
        {/* Rotating Circle */}
        <div className="
          absolute w-60 h-60 
          border-r-4 border-white 
          rounded-full
          animate-rotateCircle
        "></div>

        {/* Text */}
        <h1 className="font-bold
          absolute text-white text-2xl 
          top-1/2 left-1/2 
          -translate-x-1/2 -translate-y-1/2
        ">
          Loading...
        </h1>
      </div>

    </div>
  )
}


