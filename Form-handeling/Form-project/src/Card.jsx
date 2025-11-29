import React from 'react'
import { useState } from 'react'

const Card = () => {

    const [nam, setnam] = useState('')

    // const formSubmit=(e)=>{
    //     e.preventDefault()
    //     console.log("formm submit")
    // }
  return (
  
    <div className='flex justify-center items-center'>
        <form className='gap-[20px]' onSubmit={(e)=>{
            formSubmit(e)
        }}>
         <input type="text" placeholder='enter ur name'value={nam} className='border border-black'required 
         onChange={(e)=>{
           setnam(e.target.value)
         }}/>
         <br/>
         <button className='mt-2 w-[140px] h-[30px] text-white bg-black text-white border border-black'>Click to Submit</button>
        </form>
    </div>

  )
}

export default Card