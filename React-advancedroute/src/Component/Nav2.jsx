import React from 'react'
import { useNavigate } from 'react-router-dom'


const Nav2 = () => {
    const navi=useNavigate()
  return (
    <div>
         <button onClick={()=>{
        navi('/')
      }} className='bg-amber-300 m-3 text-amber-50 px-4 py-2 rounded'>Go to home Page</button>
      <button onClick={()=>{
        navi(-1)
      }} className='bg-amber-300 m-3 text-amber-50 px-4 py-2 rounded'>Back</button>
      <button onClick={()=>{
        navi(+1)
      }} className='bg-amber-300 m-3 text-amber-50 px-4 py-2 rounded'>Next</button>
    </div>
  )
}

export default Nav2