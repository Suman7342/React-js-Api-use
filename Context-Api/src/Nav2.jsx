import React, { useContext } from 'react'

import { PostDataContext } from './Themecontext'
const Nav2 = () => {
    const {name,age}=useContext(PostDataContext)
  return (
    <div>{name}-{age}</div>
  )
}

export default Nav2