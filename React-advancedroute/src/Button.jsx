import React, { useContext } from 'react'
import { PostDataContext } from './Context/Themedat'


const Button = () => {
    const [theme]=useContext(PostDataContext)

  return (
    <div>
        <h4 >{theme}</h4>
        <button onClick={theme("black")}>Change Color</button>

    </div>
  )
}

export default Button