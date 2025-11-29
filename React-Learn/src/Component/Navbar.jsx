import React from 'react'
// import bookmark from '../assets/bookmark.png'
import { Bookmark } from 'lucide-react';

const Navbar = (props) => {
  return (
    <div className=' bg-[#fff] border rounded-lg m-6 '>
      <div className='flex justify-between w-[250px] px-3'>
        <img className='h-10 w-10 mt-3 rounded-full' src={props.img}/>
      <h2 className='flex border-[1px] w-16 rounded-md border-black bg-[#dadada] pl-1 h-6 mt-3 pb-[14px]'>Save <Bookmark size="18px" className='mt-1 pl-1'/>
      </h2>

      </div>
      <div className='flex  flex-wrap gap-6'>
        <h3 className='ml-3 '>{props.user}<span className='ml-1 text-[10px] opacity-40'>{props.days}</span></h3>
   </div>
      
      <h2 className='ml-3'>{props.ex}</h2>
      <div className='flex gap-2 ml-3 mt-2'>
        <button className='border rounded-md bg-[#F0F0F0] p-1 px-1'>{props.btn}</button>
        <button className='border rounded-md bg-[#F0F0F0] p-1 px-1'>{props.btns}</button>
      </div>
      <div className='bg-black ml-3 h-[1px] w-56 mt-16'></div>
      <div>
        <div className='flex justify-between mx-5 mt-3'>
        <p className=''>{props.rs}</p>
        <button className='bg-black text-white rounded-md px-3 mt-1 p-1 text-[13px]'>Apply Now</button>
        </div>
        <h5 className='ml-5 text-[10px] opacity-35 mb-6' >{props.states}</h5>
        
      </div>
    </div>
  )
}

export default Navbar
