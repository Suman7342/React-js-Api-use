import React from 'react'

const LocalStorage = () => {
  // localStorage.Clear()
  // sessionStorage.clear()
  // localStorage.setItem('user',' cdkdaslcd')
// localStorage.setItem('age',25)

//   const loak=localStorage.getItem('user')
//   console.log(loak)

//   localStorage.removeItem('age')

const obj={
  name:"suman",
  age:25,
  city:"bengaluru"
}
localStorage.setItem(obj,JSON.stringify(obj))
  return (
    <div>
        <h1>Appppp</h1>
    </div>
  )
}

export default LocalStorage