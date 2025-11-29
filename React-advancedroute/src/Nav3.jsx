import React, { useContext } from 'react'
import { PostDataContext } from './Context/Themedat'

const Nav3 = () => {
    const TyDat=useContext(PostDataContext)
    console.log(TyDat)
  
    
  return (
    <div>
        <h2>color is:{TyDat}</h2>
     
    </div>
  )
}

export default Nav3