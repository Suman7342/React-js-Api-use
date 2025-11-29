import React from 'react'
import { ArrowRight } from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';


const Card = () => {
  return (
    <div className='ml-[200px]   bg-white  mt-10 px-10 py-4 rounded-[10px] w-[70%] '>
        <div className='flex justify-between'>
         <button className='bg-black text-white rounded-[40px] py-1 tracking-[.1em] px-3'>Target Audience</button>
        <button className='tracking-[.1em] font-medium'>Digital Banking Platform</button>
    </div>
        
 <div className='flex gap-10 mt-10'>
            <div >
                <h1 className='text-[30px] font-bold leading-tight'>Prospective<br></br> <span>Customer</span>
                <br></br>
                <span>Segmentation</span></h1>
                <p className='mt-5'>Lorem ipsum dolor, sit<br></br> amet consectetur adipisicing elit.<br></br> Veniam, laudantium! Lorem ipsum dolor sit amet.</p>
                 <p className='mt-20' ><ArrowUpRight size="50px"/></p>
            </div>

            {/* image */}
             <div className="w-[350px] h-[420px]  bg-black text-white rounded-[30px] overflow-hidden relative">
      {/* Top Image */}
      <img
        src="https://i.pinimg.com/1200x/15/e1/ef/15e1efb7a21344f104b2923798b13fa0.jpg"
        alt="Customer"
        className="w-full h-[100%] object-cover"
      />

      {/* Number Circle */}
      <div className="absolute top-4 left-4 bg-white text-black w-7 h-7 rounded-full flex items-center justify-center font-semibold">
        1
      </div>

      {/* Text Section */}
      <div className="absolute bottom-24 text-black px-5 text-[15px] leading-tight">
        <p>
          Prime customers,
          <br /> that have access
          <br /> to bank credit
          <br /> and are satisfied
          <br /> with the current
          <br /> product
        </p>
      </div>

      {/* Button */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
        <button className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2 px-5 py-2 rounded-full text-white font-medium transition">
          Satisfied <ArrowRight size={16} />
        </button>
      </div>
    </div>

     <div className="w-[350px] h-[420px] bg-black text-white rounded-[30px] overflow-hidden relative">
      {/* Top Image */}
      <img
        src="https://i.pinimg.com/736x/13/f8/53/13f853433160e9dc64e0ea7af2c2d1cf.jpg"
        alt="Customer"
        className="w-full h-[100%] object-cover"
      />

      {/* Number Circle */}
      <div className="absolute top-4 left-4 bg-white text-black w-7 h-7 rounded-full flex items-center justify-center font-semibold">
        1
      </div>

      {/* Text Section */}
      <div className="absolute bottom-24 text-white px-5 text-[15px] leading-tight">
        <p>
          Prime customers,
          <br /> that have access
          <br /> to bank credit
          <br /> and are satisfied
          <br /> with the current
          <br /> product
        </p>
      </div>

      {/* Button */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
        <button className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2 px-5 py-2 rounded-full text-white font-medium transition">
         Underserved <ArrowRight size={16} />
        </button>
      </div>
    </div>

    <div className="w-[400px] h-[420px] bg-black text-white rounded-[30px] overflow-hidden relative">
      {/* Top Image */}
      <img
        src="https://i.pinimg.com/736x/0b/c8/69/0bc869e385556be972e52749f37edfc3.jpg"
        alt="Customer"
        className="w-full h-[100%] object-cover"
      />

      {/* Number Circle */}
      <div className="absolute top-4 left-4 bg-white text-black w-7 h-7 rounded-full flex items-center justify-center font-semibold">
        1
      </div>

      {/* Text Section */}
      <div className="absolute bottom-24 text-white px-5 text-[15px] leading-tight">
        <p>
          Prime customers,
          <br /> that have access
          <br /> to bank credit
          <br /> and are satisfied
          <br /> with the current
          <br /> product
        </p>
      </div>

      {/* Button */}
      <div className="absolute bottom-5 left-1/2 w -translate-x-1/2">
        <button className="bg-blue-600 w-40 hover:bg-blue-700 flex items-center gap-2 px-5 py-2 rounded-full text-white text-[14px] font-bold transition">
          Under banked <ArrowRight size={16} />
        </button>
      </div>
    </div>

     

        </div>
      
    </div>
  )
}

export default Card
