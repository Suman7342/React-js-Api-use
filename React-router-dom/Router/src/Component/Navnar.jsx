import React from 'react'
import { Link } from 'react-router-dom'

const Navnar = () => {
  return (
    <div className='flex bg-amber-200 justify-between space-between'>
      <h1>Suman</h1>
      <div className='flex gap-10 items-end mr-4'>
         <Link to='/'>Home</Link>
<Link to='/About'>About</Link>
<Link to='/Footer'>Contact Us</Link>
      </div>

    </div>
  )
}

export default Navnar