import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  const linke = [
    { label: "Home", to: "/" },
    { label: "Courses", to: "/Courses" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
    { label: "Login", to: "/login" },
    { label: "Sign-up", to: "/signup" },
    
  ];

  return (
    <div className='flex items-center justify-between px-4 py-4 bg-cyan-600'>
      <h2 className='text-xl'>Suman Dev</h2>
      <div className='flex gap-10'>
        {linke.map((like) => (
          <Link className='text-xl' key={like.label} to={like.to}>
            {like.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Navbar