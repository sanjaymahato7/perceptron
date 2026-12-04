
import { assets } from "../assets/assets"

export const Contact=()=>{
    return (
        <div>

            <div className="text-center text-2xl pt-10 text-gray-500 ">
            <p>CONTACT <span className="text-gray-700 font-semibold">US</span></p>

            </div>

            <div className="flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm mt-10">
            <div>
            <img className="w-full md:max-w-[360px]" src={assets.contact_image} alt="" />

            </div>

            <div className="flex flex-col justify-center items-start gap-7 border-gray-100 border-2 rounded-lg px-3 py-4">
            <p>Our OFFICE</p>
            <p>54789 willms Station <br /> Suite 350, Washingtom,USA</p>
           
            <p>Tel:4567895545</p>
            <p>Email:greatewebsite@gmail.col</p>
             
             <p>Careers at PRESCRIPTO</p>
             <p>Learn more about out teams and job openings</p>
            
                 <div className='mt-3 '>
                    <button onClick={()=>{navigate('');scrollTo(0,0)}} className='flex cursor-pointer items-center text-black border-2 px-6 py-3 rounded-full text-sm m-auto md:m-0  transition-all duration-300 bg-black text-white hover:bg-white hover:text-black gap-3'>Explore more</button>
                </div>

            

            </div>
            </div>

        </div>
       

    )
}