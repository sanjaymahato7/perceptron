import React, { useRef, useState } from 'react'
import { assets } from '../assets/assets'

export const MyProfile = () => {

  // THIS LINE OF CODE WRITE TO UPLOAD IMAGE FROM PC THAT IS USED
    const fileInputRef = useRef(null)

  const[userdata,setuserdata]=useState({
    name:"Sanjay Mahato",
    Image:assets.profile_pic,
    email:"sanjaymahato3271@gmail.com",
    phone:'+916200979457',
    address:{
      line1:"Durgabhagwati-4",
     line2:"Rautahat,Nepal"
    },
    gender:'Male',
    dob:'20-04-2007'
  })

  // this is edit the name of all the detail function is created
const[isEdit,Setisedit]=useState(false)

 // IMAGE UPLOAD FUNCTION
  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const previewImage = URL.createObjectURL(file)
      setuserdata(prev => ({
        ...prev,
        Image: previewImage
      }))
    }
  }



  return (
    <div className='w-full'>
    <div className=' p-4 border-2 rounded-l-2xl rounded-r-2xl hover:bg-blue-100     bg-blue-300 max-w-lg flex flex-col gap-2 text-sm ml-20 mt-3'>
  {/* <img src={userdata.Image} alt=""  className='w-36 rounded ' /> */}
  {/* this line of code used to upload image from your pc under easily */}

  {/* PROFILE IMAGE */}
  <div className="w-36 h-36 mt-2.5 hover:to-black bg-black rounded flex items-center justify-center">
        <img
          src={userdata.Image}
          alt="profile"
          className='w-36 rounded-4xl cursor-pointer'
          onClick={() => isEdit && fileInputRef.current.click()}
        />
</div>
        {/* HIDDEN FILE INPUT */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          className="hidden"
          onChange={handleImageChange}
        />

  {/*Name  */}
  {
    
    isEdit
    ? <input type="text" className='bg-gray-50 text-3xl font-medium max-w-60 mt-4'  value={userdata.name} onChange={e=>setuserdata(prev=>({...prev,name:e.target.value}))} />
    : <p className=' font-medium text-3xl text-neutral-800 mt-4'>{userdata.name}</p>
  }
  <hr className='bg-zinc-400 h-[1px] border-none' />

  {/* Contact Infor */}
  <div>
    <p className='text-neutral-500 underline mt-3'>CONTACT INFORMATION</p>

    <div className=' grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
    <p className='font-medium'>Email Id:</p>
    <p className='text-blue-500'>{userdata.email}</p>
    <p className='font-medium'>Phone:</p>
     { isEdit
    ? <input type="text" className='bg-gray-100 max-w-52 pl-2'  value={userdata.phone} onChange={e=>setuserdata(prev=>({...prev,phone:e.target.value}))} />
    : <p>{userdata.phone}</p>
  }
  <p className='font-medium'>Address</p>
  {
    isEdit
    ? <p>
      <input type="text" className='bg-gray-100 max-w-52 pl-2'  value={userdata.address.line1} onChange={e=>setuserdata(prev=>({...prev,address:{...prev.address,line1:e.target.value}}))}  />
      <br />
    <input type="text" className='bg-gray-100 max-w-52 pl-2 mt-2' value={userdata.address.line2} onChange={e=>setuserdata(prev=>({...prev,address:{...prev.address,line2:e.target.value}}))}  />
      
    </p>
    : <p>
        {userdata.address.line1}
        <br />
        {userdata.address.line2}

    </p>
  }
  </div>
</div>
<p className='text-neutral-500 underline mt-3'>BASIC INFORMATION</p>
<div  className=' grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
  <p className='font-medium'>Gender:</p>
  {
    isEdit
    ? <select onChange={(e)=>setuserdata(prev=>({...prev,gender:e.target.value}))} value={userdata.gender}>
    <option value="Male">Male</option>
    <option value="Female">Female</option>

    </select>
    : <p>{userdata.gender}</p>
  }

  <p className='font-medium mt-3'>Birthday</p>
  {
    isEdit
    ? <input type="text" className='bg-gray-100 max-w-52 pl-2 mt-1' onChange={(e)=>setuserdata(prev=>({...prev,dob:e.target.value}))} value={userdata.dob}/>
    : <p>{userdata.dob}</p>
  }
</div>
 
  <div  >
    {
      isEdit
      ?  <button onClick={ ()=>Setisedit(false)}  className="border-2 mt-1.5 hover:bg-blue-500 hover:text-white py-1 px-8 rounded-2xl cursor-pointer "> Save Infomation </button>
      : <button onClick={ ()=>Setisedit(true)} className="border-2 mt-1.5 hover:bg-blue-500 hover:text-white py-1 px-8 rounded-2xl cursor-pointer "> Edit</button>

    }
  </div>
       </div>
    </div>
  )
}

// export default MyProfile
