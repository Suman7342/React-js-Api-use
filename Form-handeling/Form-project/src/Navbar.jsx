import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='bg-[#191B1C]  shadow-blue-500/50 '>
      <div className='h-[70px] flex z-[0] items-center justify-between px-6 py-3 fixed top-0 w-full'>

      
      {/* Logo */}
      <img 
        className='w-[190px] ml-11' 
        src="https://cdn.prod.website-files.com/63e0f1f28476714c8c2cb1c3/63e3efc7ff997747e250501c_logo-header.svg" 
        alt="logo"
      />

      {/* Menu */}
      <div className='flex gap-8 w-[60%] justify-center text-[17px] text-black'>
      {[
          'About Us',
          'Features',
          'Solution',
          'Resources',
          'Partner',
          'Pricing',
          'Log in'
        ].map((label) => (
          <a key={label} className='font-medium text-black hover:text-blue-800' href="#">{label}</a>
        ))}
      
      </div>

      {/* Button */}
      <button className=' text-blue-700 border-2 border-blue-700 hover:bg-blue-800 hover:text-white px-5 py-2 rounded-lg mr-20'>
        Try For Free
      </button>

      </div>
    </div>
  )
}

export default Navbar
