import { specialityData } from "../assets/assets";

function Speciality() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 p-4 ">
      {specialityData.map((item, index) => (
        <div key={index} className="p-3 border rounded">
          <img src={item.image} alt={item.speciality} />
          <p>{item.speciality}</p>
        </div>
      ))}
    </div>
    

  );
}

export default Speciality;
