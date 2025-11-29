import axios from 'axios'
import { useState } from 'react'

const Apis = () => {

 

    //    fetch api using function
    //  async function setApi(){
    //   const dat=await fetch("https://pokeapi.co/api/v2/pokemon")
    //   console.log(dat);   
    // }

// fetch api using arrow function

// const handleClick=async ()=>{

//      const dat=await fetch("https://www.httpbin.org/status/200")
//      console.log(dat);

// }


// axios Apis fetch
 const [data, setdata] = useState([])
const handleClick=async()=>{
    const dat=await axios.get('https://picsum.photos/v2/list')
    setdata(dat.data)
    
}
  return (
   
    <div>
        <button onClick={handleClick}>Click</button>
        <div>
          {data.map(function(e,idx){
            return <h1>{e.author}{idx }</h1>
          })}
        </div>
    </div>
  )
}

export default Apis