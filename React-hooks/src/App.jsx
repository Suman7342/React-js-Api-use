import { useState } from 'react';
import './App.css'

function App() {

  const [first, setfirst] = useState(0)

const fist1Btn=()=>{
  setfirst(first+1)
}
const sec2Btn=()=>{
  setfirst(first-1)
}
const jump4=()=>{
  setfirst(first+4)
}

  return (
   
    <div>
   <h1>Total Time Click{first}</h1>
    <button onClick={fist1Btn}>Click</button>
    <br></br>
    <button onClick={sec2Btn}>Click</button>
    <br/>
    <button onClick={jump4}>Click</button>

    </div>
)}

export default App;
