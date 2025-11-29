import React, { useEffect, useState } from 'react'

const Useefet = () => {
const [a, setA] = useState(0)
const [b, setB] = useState(0)

useEffect(function(){
    console.log("UseEfffect running");
    
},[a])
  return (
    <div>
        
<h1>{a}</h1>
<h1>{b}</h1>

        <button onClick={function(){
            setA(a+1)
        }}>Button A</button>
        <br></br>
        <button 
        onClick={function(){
            setB(b-1)
        }}
        >Button B</button>
    </div>
  )
}

export default Useefet