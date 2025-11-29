import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Signup = () => {
  return (
    <div >
      <h1>Sign-up Page</h1>

      <Link className='flex items-center px-10 py-10 gap-5' to='/Signup/Men'>
      Men
      </Link>
      <Link className='flex items-center px-10 py-10 gap-5' to='/Signup/Women'>
      Women
      </Link>
      <Link className='flex items-center px-10 py-10 gap-5' to='/Signup/Kids'>
      Kids Section
      </Link>

      <Outlet/>
    </div>
  )
}

export default Signup