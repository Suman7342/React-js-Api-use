import React, { useState } from 'react'

const Form = () => {


    // Two Way binding*****

    const [nams, setnams] = useState(" ");

    const handleBtn=(e)=>{
         e.preventDefault(e)
         console.log("form submitted by",nams);
         setnams("")
    }

  return (
    <div>
        <form onSubmit={(e)=>{
            handleBtn(e)
        }}>

         <input type="text" placeholder='enter ur name' value={nams} className='border border-black'required 
         onChange={(e)=>
            setnams(e.target.value)
         }
        />
         <br/>
         <button className='mt-2 w-[140px] h-[30px] text-white bg-black text-white border border-black'>Click to Submit</button>
        </form>
    </div>
  )
}

export default Form