import { useContext } from "react"
import { PostDataContext } from "../Context/Themedat";


const ContextApi = (props) => {
    
const data=useContext(PostDataContext)
console.log(data);


   
    
  return (
    
    <div >
        <h1>Theme is:{props.data}</h1>
        <button onClick={()=>{
            props.setTheme("Blue")
        }} className='p-4 bg-amber-300'>Color Change</button>
        
        
    </div>
   
  )
}

export default ContextApi