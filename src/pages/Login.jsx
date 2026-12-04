import  { useState } from 'react'
import { useNavigate } from 'react-router-dom'



 export const Login = () => {
  const navigate=useNavigate();

   // crete the login of updata easily of data
       const[userlogin,setuserlogin]=useState({
          email:"",
           password:"",
       })
   
   
   
   const handlelogin=(e)=>{
       const name=e.target.name;
       const value=e.target.value;
   
   
   
       //TWO METHOD TO UPDATE THE DATA 
       // 1. FIRST METHOD 
       setuserlogin({
           ...userlogin,
           [name]:value,
       });
   }
   // submit the login using this function line of code is write 
   const handleloginsubmit=async(e)=>{
       e.preventDefault();
       try {
         const response= await fetch(`http://localhost:4000/api/auth/login`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
        },
        body:JSON.stringify(userlogin), // to conver object to json srting format that are used
        
    });



const data = await response.json(); // server se jo bhi data or response ata hai use javascript object me convert kardeta hai

if(response.ok){
    console.log("NEW USER OF DATA ",userlogin.email,userlogin.password);
      // console.log("Server Response:", data.token);
    //   console.log("this is user-id to tackle to the authentication")
 

      alert("login Successful!");

// localStorage.setItem("token", data.token);

      // STORE THE TOKEN IN LOCALHOST LIKE AUTH.JSX FILE UNDER 
    //   storeTokenInLS(data.token);
      // reset form or refresh
      setuserlogin({email:"",password:""});

      navigate("/");

    
     }else {
      alert( data.msg  || "Sometime went wrong");
    } } catch (error) {
        console.log("register error show == ",error);
        alert("Network error");
        
    }
   }
   


  return (
    <div className="w-full h-screen">
       <div className="flex justify-center items-center h-screen ">
        <form action="#" onSubmit={handleloginsubmit} className=" w-80 border-sky-100 flex flex-col p-4 rounded-2xl shadow-xl gap-1 h-70 ">
            <h1 className="text-black text-2xl text-center font-medium ">Login here</h1>

            
            <label htmlFor="email">Email</label>
            <input type="text" placeholder="" required id="" autoComplete="off" name="email"  value={userlogin.email} onChange={handlelogin}   className="border-2" />
            <label htmlFor="password">Password</label>
            <input type="text" placeholder=""  required id="" autoComplete="off" name="password"  value={userlogin.password} onChange={handlelogin}   className="border-2"/>

            <button className="border-2 mt-1.5 bg-blue-500 text-white py-1 rounded-2xl cursor-pointer hover:bg-black"> Create account</button>

            <p className='mt-3 text-center'>Already have an account ? <span className="text-blue-600 underline"> <a href="/"></a></span></p>
        </form>
       </div>
       </div>
  )
}


