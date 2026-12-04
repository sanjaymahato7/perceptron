import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {

  // maily used this function is or usestate is used to redirect all the spelist or doctor
  const navigate=useNavigate();

  // maily design start show specialities 
  const{speciality}=useParams();
  const [filterDoc,setFilterDoc]=useState([]);
  


  // now create the appcontext 
  const{doctors}=useContext(AppContext);



  // maily used to filter the apply this function 
  const applyFilter=()=>{
    if(!Array.isArray(doctors)) return;
    if(speciality){
      setFilterDoc(doctors.filter(doc=>doc.speciality===speciality))

    }else{
      setFilterDoc(doctors)
    }

  }
  // used to see the change of condition or data 
  useEffect(()=>{
    if(Array.isArray(doctors)){

      applyFilter();
    }
  },[doctors,speciality])

  return (
    <div>
    {/* this part is make search and sidebar make this line of code start  */}
    <p className="text-gray-600 ml-2 mt-5">Browser through the doctors specialist.</p>
     <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
      <div className=" flex flex-col gap-4 text-sm text-gray-600">
      {/* first condition is true than show search how many present in this type of doctors 
        HOW TO MAKE THE DYNAMIC CONDITION AND STYLING */}
        <p onClick={()=>speciality=== "General-physician" ? navigate("/doctors"): navigate("/doctors/General physician")} className= {`w-[94vw] sm:w-auto pl-3 py-1.5 ml-2  pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "General physician" ? "bg-indigo-100 text-black":""} `}>General physician</p>
        <p onClick={()=>speciality=== "Gynecologist" ? navigate("/doctors"): navigate("/doctors/Gynecologist")} className= {`w-[94vw] sm:w-auto pl-3 py-1.5 ml-2  pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "Gynecologist" ? "bg-indigo-100 text-black":""} `}>Gynecologist</p>
        <p onClick={()=>speciality=== "Dermatologist" ? navigate("/doctors"): navigate("/doctors/Dermatologist")} className= {`w-[94vw] sm:w-auto pl-3 py-1.5 ml-2  pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "Dermatologist" ? "bg-indigo-100 text-black":""} `}>Dermatologist</p>
        <p onClick={()=>speciality=== "Pediatricians" ? navigate("/doctors"): navigate("/doctors/Pediatricians")} className= {`w-[94vw] sm:w-auto pl-3 py-1.5 ml-2  pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "Pediatricians" ? "bg-indigo-100 text-black":""}  `}>Pediatricians</p>
        <p onClick={()=>speciality=== "Neurologist" ? navigate("/doctors"): navigate("/doctors/Neurologist")} className= {`w-[94vw] sm:w-auto pl-3 py-1.5 ml-2  pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "Neurologist" ? "bg-indigo-100 text-black":""} `}>Neurologist</p>
        <p onClick={()=>speciality=== "Gastroenterologist" ? navigate("/doctors"): navigate("/doctors/Gastroenterologist")} className= {`w-[94vw] sm:w-auto pl-3 py-1.5 ml-2  pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality=== "Gastroenterologist" ? "bg-indigo-100 text-black":""}`}>Gastroenterologist</p>
      </div>
     







{/* this line of code start all the doctor detail show this is apply */}
    
    <div className="grid grid-cols-2 sm:grid-cols-1 md:grid-cols-5 gap-3 p-4 w-full   ">
      {filterDoc.map((item) => (
        <div onClick={()=>navigate(`/appointment/${item._id}`)} key={item._id} className="shadow-lg p-4 rounded-md cursor-pointer  hover:translate-y-[-10px] transition-all duration-500">
          <img  src={item.image} alt={item.image} className="bg-blue-50 " />
        <div className="flex items-center gap-2 text-sm text-center text-green-500">
        <p className="w-2 h-2 bg-green-500 rounded-full"></p><p>Available</p>

        </div>

          <h2 className="text-sm font-bold">{item.name}</h2>
      
          <p>{item.speciality}</p>
          <p>{item.experience}</p>
          
        </div>
      ))}
    </div></div>
    <div className=" flex justify-center">
      <button onClick={()=>{navigate("/alldoctor"); scrollTo(0,0)}} className="border-2 px-6 py-2 rounded-full capitalize text-2xl cursor-pointer hover:scale-105 transition-all duration-300 bg-white gap-3 capitalize hover:bg-black hover:text-white hover:border-hidden mt-10">more</button>
    </div>
    </div>
  );
};

export default Doctors;
