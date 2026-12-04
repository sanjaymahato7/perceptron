export const About = () => {
    return (
        <div className="aboutsection">
            <div className=" text-center text-2xl uppercase font-bold mt-10 sm:text-center">
                <h1 className="text-sm sm:text-xl lg:text-2xl">about us</h1>
            </div>

{/* this section is content section start */}
            <div className="flex flex-col  md:flex-row gap-10 mb-28 text-sm mt-10 w-full max-w-[80rem] mx-auto">

            <div className="img ">
                <img className="w-full max-w-sm  object-cover rounded-lg   sm:w-40  sm:justify-center md:justify-center md:w-72 lg:w-96 mx-auto" src="about_image.png" alt=""  />
            </div>

            <div className="text-black text-balance ">
                <p className="text-sm ml-3 ">welcome to Prescripto, your trusted partner in managing your healthcare needs converniently and efficient. At Presscripto, we understand the challenges individuals face when it comes to shceduling doctor appointments and managing their heath records</p>
                <p className="mt-1 text-sm ml-3">Prescripto is committed to excellence in healthcare technology. We continuously strive to enhance out platform,interating the latest advancements to improve user experience and deliver superior service.Whether you're booking your first appointment or managing ongoing care,Prescripto is here to support you every step of the way.</p>

                <h1 className=" text-sm ml-3 sm:ml-4 lg:w-3xl md:text-2xl  uppercase font-bold mt-10">Our Vision</h1>
                <p className="mt-4 text-sm  ml-3 ">Our vision at Prescripto is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare provides making it easier for you to acess the cate yout need,when you need it.</p>
            </div>

 </div>

 


        </div>




    )
}