
import { useContext } from 'react'
 import { DataContext } from '../Context/Provider1'


const Store = () => {
   const {user,setUser}=useContext(DataContext)
  return (
    <div>
        <h2>Store Component</h2>
        <h1>Name:{user.name}</h1>
        <h1>Name:{user.age}</h1>
        <button onClick={()=>{                                 
            setUser({...user,age:user.age+1})
        }}>Increase Age</button>

    </div>
  )
}

export default Store