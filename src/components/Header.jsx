
import { assets } from '../assets/assets'

export const Header = () => {
  return (
    <div className="homesection" >
        
        {/* <div className=" flex flex-col flex-wrap md:px-10 mid:flex-row justify-around w-full max-w-[80rem] font-bold bg-blue-400 items-center border-2 h-96 mt-4 mx-auto"> */}
        <div className='flex flex-col md:flex-row flex-wrap bg-blue-400 rounded-lg px-6 md:px-10 lg:px-20 max-w-[80rem] w-full m-auto mt-2  hover:bg-blue-900'>

        {/* -----left side desing section ------ */}
            <div className="md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]">
                <p className="text-3xl md:text-4xl lg:text-5xl font-semibold leading md:leading-tight lg:leading-tight text-white ">Book Appointment <br /> With Trusted Doctor</p>
                <div className=" flex flex-col md:flex-row items-center gap-3 text-sm font-light ">
                    <img src="homeimg.png" alt=""   className=" h-10 mt-3"/>
                    <p className=" text-xl font-bold">Simple browser through out extensive list of <br  className='hidden sm:block'/> trusted doctor schedule your appointment hossle-free</p>
                </div>
                
                <a href="/my-appointments" className='flex items-center border-2 px-8 py-3 rounded-full text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300 bg-white hover:bg-black hover:text-white border-hidden gap-3' > Back appointment <img className='w-3 hover:text-white' src={assets.arrow_icon} alt=""/></a>
                
            </div>

            {/* ---- right side of design section starts ------ */}
          
      <div className='md:w-1/2 relative'>
        <img src={assets.header_img} alt="" className="w-full md:absolute bottom-0 h-auto rounded-2xl"  />

      </div>

          </div>
          </div>
  )
}

