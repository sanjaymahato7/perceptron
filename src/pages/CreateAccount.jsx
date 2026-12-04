import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

 export const CreateAccount = () => {
    const navigate=useNavigate();

    // create state of usestate
    const [state,setstate]=useState('Sign Up')
    
    // crete the login of updata easily of data
    const[userlogin,setuserlogin]=useState({
       fullname:"",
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
         const response= await fetch(`http://localhost:4000/api/auth/contact`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
        },
        body:JSON.stringify(userlogin), // to conver object to json srting format that are used
        
    });



const data = await response.json(); // server se jo bhi data or response ata hai use javascript object me convert kardeta hai

if(response.ok){
    console.log("NEW USER OF DATA ",userlogin.fullname, userlogin.email,userlogin.password);
      // console.log("Server Response:", data.token);
    //   console.log("this is user-id to tackle to the authentication")
 

      alert("login Successful!");

// localStorage.setItem("token", data.token);

      // STORE THE TOKEN IN LOCALHOST LIKE AUTH.JSX FILE UNDER 
    //   storeTokenInLS(data.token);
      // reset form or refresh
      setuserlogin({fullname:"", email:"",password:""});

      navigate("/login");

    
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
        <form action="#" onSubmit={handleloginsubmit} className=" w-80 border-sky-100 flex flex-col p-4 rounded-2xl shadow-xl gap-1">
            <h1 className="text-black text-2xl ">{state==='Sign Up' ? "Create Account":"Login"}</h1>
            <p>Please {state==='Sign Up'? "sing up":"log in"} to back appointment</p>
            
             <label htmlFor="fullname">Full Name</label>
            <input type="text" placeholder=""  required id="" autoComplete="off" name="fullname"  value={userlogin.fullname} onChange={handlelogin}  className="border-2"/>

            <label htmlFor="email">Email</label>
            <input type="text" placeholder="" required id="" autoComplete="off" name="email"  value={userlogin.email} onChange={handlelogin}   className="border-2" />
            
            <label htmlFor="password">Password</label>
            <input type="text" placeholder=""  required id="" autoComplete="off" name="password"  value={userlogin.password} onChange={handlelogin}   className="border-2"/>

            <button className="border-2 mt-1.5 bg-blue-500 text-white py-1 rounded-2xl cursor-pointer hover:bg-black">{state==='Sign Up' ? "Create Account":"Login"}</button>

            <p>Do you want to login? <span className="text-blue-600 underline"> <a href="/login"> Loginhere</a></span></p>

           
        </form>
       </div>
       </div>
  )
}

// export default CreateAccount


// that is logic wise contional or turnary operation how to performm
//  <div className="w-full h-screen">
//        <div className="flex justify-center items-center h-screen ">
//         <form action="#" onSubmit={handleloginsubmit} className=" w-80 border-sky-100 flex flex-col p-4 rounded-2xl shadow-xl gap-1">
//             <h1 className="text-black text-2xl ">{state==='Sign Up' ? "Create Account":"Login"}</h1>
//             <p>Please {state==='Sign Up'? "sing up":"log in"} to back appointment</p>
            
//             {
//                 state==='Sign Up' && <div className='flex flex-col'> <label htmlFor="fullname">Full Name</label>
//             <input type="text" placeholder=""  required id="" autoComplete="off" name="fullname"  value={userlogin.fullname} onChange={handlelogin}  className="border-2"/>
//             </div>

//             }

            
//             <label htmlFor="email">Email</label>
//             <input type="text" placeholder="" required id="" autoComplete="off" name="email"  value={userlogin.email} onChange={handlelogin}   className="border-2" />
//             <label htmlFor="password">Password</label>
//             <input type="text" placeholder=""  required id="" autoComplete="off" name="password"  value={userlogin.password} onChange={handlelogin}   className="border-2"/>

//             <button className="border-2 mt-1.5 bg-blue-500 text-white py-1 rounded-2xl cursor-pointer hover:bg-black">{state==='Sign Up' ? "Create Account":"Login"}</button>

//             {/* <p>Already have an account ? <span className="text-blue-600 underline"> <a href="/login"> Loginhere</a></span></p> */}

//             {
//                 state==="Sign Up"
//                 ? <p>Already have an account ?<span onClick={()=>setstate('Login')}  className="text-blue-600 underline cursor-pointer"> <a href="/login"  >Loginhere</a> </span></p>
//                 : <p>Create an new account ?<span onClick={()=>setstate('Sign Up')} className="text-blue-600 underline cursor-pointer"> click here</span> </p>
//             }
//         </form>
//        </div>
//        </div>










// import { useState } from "react"
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../store/auth";


// export const Login =()=>{

//     // crete the login of updata easily of data
//     const[userlogin,setuserlogin]=useState({
//         :"",
//         password:"",
//     })
// // create to move next page login is sucessfully
//  const navigate=useNavigate();
//  // this like of code create a CONTEXT API TO ACCESS ANY OF FOLDER EASILY
//  // this like of code give the error without under write the curly brases

//  const {storeTokenInLS}=useAuth();

// // handlelogin function using to chage or upadate the data 
// const handlelogin=(e)=>{
//     const name=e.target.name;
//     const value=e.target.value;



//     //TWO METHOD TO UPDATE THE DATA 
//     // 1. FIRST METHOD 
//     setuserlogin({
//         ...userlogin,
//         [name]:value,
//     });

// // 2. METHOD 
// // setuserlogin((prev)=>({
// //     ...prev,
// //     [name]:value
// // }));

// };


// // submit the login using this function line of code is write 
// const handleloginsubmit=async(e)=>{
//     e.preventDefault(); //prevents the form from refreshing the page after submission.
//     // console.log("upper of login is data :",userlogin);
//     // alert("login sucessfully")

    
//         //BACKEND FATCH THE DATA START THIS LINE OF CODE TO START
//         // this section is connect the to fatch data under or store database
//      try {
//          const response= await fetch(`http://localhost:5000/api/auth/login`,{
//         method:"POST",
//         headers:{
//             "Content-Type":"application/json",
//         },
//         body:JSON.stringify(userlogin), // to conver object to json srting format that are used
        
//     });



// const data = await response.json(); // server se jo bhi data or response ata hai use javascript object me convert kardeta hai

// if(response.ok){
//     console.log("NEW USER OF DATA ",userlogin.,userlogin.password);
//       console.log("Server Response:", data.token);
//     //   console.log("this is user-id to tackle to the authentication")
 

//       alert("login Successful!");

// // localStorage.setItem("token", data.token);

//       // STORE THE TOKEN IN LOCALHOST LIKE AUTH.JSX FILE UNDER 
//       storeTokenInLS(data.token);
//       // reset form or refresh
//       setuserlogin({:"",password:""});

//       navigate("/contact");

    
//      }else {
//       alert( data.msg  || "Sometime went wrong");
//     } } catch (error) {
//         console.log("register error show == ",error);
//         alert("Network error");
        
//     }


// }
//     return(
//        <section >
//        <div className="loginheadbg">
//        <h1>{userlogin.}</h1>
//        <h2>{userlogin.password}</h2>
//        </div>
      
//             <div className="reg">
//                 <div className="container11L">
//                     <div className="regimg">
//                         <img src="/img/login-2.jpeg" alt="this is registration image " />
//                     </div>

//                     <div className="regform">

//                         <div className="reghead">
//                             <h1>login form</h1>
//                         </div>

// <div className="sectionform">


//                         <form action="#"  onSubmit={handleloginsubmit}>
//                             <div>
//                                 <label htmlFor=""> </label><br />
//                                 <input type="text" placeholder="" required id="" autoComplete="off" name=""  value={userlogin.} onChange={handlelogin}/>
//                             </div>

//                             <div>
//                                 <label htmlFor="password"> password</label><br />
//                                 <input type="text" placeholder="password" required id="password" autoComplete="off" name="password"  value={userlogin.password} onChange={handlelogin}/>
//                             </div>
//                             <div className="regbtn">
//                             <button>login now</button>

//                             </div>
//                         </form>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     )
// }
