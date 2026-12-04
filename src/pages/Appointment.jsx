import { useContext, useEffect, useState } from "react";
import { data, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

export const Appointment = () => {

  const { id } = useParams();     // correct key name
  const { doctors,  currencySymbol } = useContext(AppContext);
  

  const [docInfo, setDocInfo] = useState(null);
  
  



  const fetchDocInfo = () => {
    const docnfo = doctors?.find((doc) => String(doc._id) === String(id));
    setDocInfo(docnfo);
    console.log("data info is :", doctors.docnfo);
    console.log("doctoer name is :", doctors[0].about)
  };

 

    // cteate a function 
  const getAvailableslotes=async()=>{
  }
  

 
    
     
   

  

   useEffect(() => {
    fetchDocInfo();
  }, [doctors, id]);


useEffect(()=>{ 
  getAvailableslotes()
},[docInfo])





  if (!docInfo) return <p>Loading...</p>;

  return (
    <div >
      {/* ---- Doctor Details ------ */}
      <div className=" flex flex-col sm:flex-row gap-4 mt-10 w-full max-w-[80rem]">
        <div>
          <img  className="bg-blue-400 w-full sm:max-w-72 rounded-lg"  src={docInfo.image} alt={docInfo.name} />

        </div>

        <div className=" flex-1  border-gray-400 border-2 rounded-lg p-8 py-7 bg-white sm:max-0 mt-[-80px] sm:mt-0">

          {/* --- doc into:name degree experince */}
          <p className="flex items-center text-2xl gap-2 font-medium text-gray-800">{docInfo.name}
            <img src={assets.verified_icon} alt="" className="w-5"/>
          </p>
          <div className="flex items-center text-2xl gap-2 font-medium text-gray-500">
            <p>{docInfo.degree} - {docInfo.speciality}</p>
            <button className="border-2 cursor-pointer rounded-lg text-sm px-2 ">{docInfo.experience}</button>
          </div>

          {/* --- doctor about----- */}
          <div className="mt-2">
            <p className="flex items-center text-2xl gap-2 font-medium text-gray-800">
              About <img src={assets.info_icon} alt="" />
            </p><p className="text-gray-500">{docInfo.about}</p>
          </div>
          <p className="text-2xl font-medium mt-4">
            Appointment fee: <span className="text-black font-bold">{currencySymbol}{docInfo.fees}</span>
          </p>

        </div>
      </div>
{/* --- BOOKING SLOT---- */}


    </div>
  );
};

export default Appointment;
