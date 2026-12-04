import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Topdoctor = () => {

  // maily used this function is or usestate is used to redirect all the spelist or doctor
  const navigate=useNavigate();

  // now create the appcontext 
  const{doctors}=useContext(AppContext);

  return (
    <div>
    <div className="text-center">
      <h1 className="text-3xl font-medium mt-10 text-center capitalize mb-2"> top doctors to book </h1>
      <p>Simple browser through out extensive list of trusted doctors. </p>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-1 md:grid-cols-5 gap-3 p-4 w-full max-w-[80rem] mx-auto mt-10 ">
      {doctors.map((item) => (
        <div onClick={()=>navigate(`/appointment/${item._id}`)} key={item._id} className="shadow-lg p-4 rounded-md cursor-pointer  hover:translate-y-[-10px] transition-all duration-500">
          <img  src={item.image} alt={item.name} className="bg-blue-50 " />
        <div className="flex items-center gap-2 text-sm text-center text-green-500">
        <p className="w-2 h-2 bg-green-500 rounded-full"></p><p>Available</p>

        </div>

          <h2 className="text-sm font-bold">{item.name}</h2>
      
          <p>{item.speciality}</p>
          <p>{item.experience}</p>
          
        </div>
      ))}
    </div>
    <div className=" flex justify-center">
      <button onClick={()=>{navigate('/alldoctor'); scrollTo(0,0)}} className="border-2 px-6 py-2 rounded-full text-2xl cursor-pointer hover:scale-105 transition-all duration-300 bg-white gap-3 capitalize hover:bg-black hover:text-white hover:border-hidden mt-10">more</button>
    </div>
    </div>
  );
};

export default Topdoctor;
