// import React, { useState } from 'react'
// import Navbar from './Component/Navbar'
// import Footer from './Component/Footer'
// import Home from './Page/Home'
// import { Route, Routes } from 'react-router-dom'
// import About from './Page/About'
// import Contact from './Page/Contact'
// import Login from './Page/Login'
// import Signup from './Page/Signup'
// import NotFound from './Page/NotFound'
// import Product from './Page/Product'
// import Men from './Page/Men'
// import Women from './Page/Women'
// import Kids from './Page/Kids'
// import Courses from './Page/Courses'
// import CourseDetail from './Page/CourseDetail'
import Button from './Button'
import Nav3 from './Nav3'
// import ContextApi from './Component/ContextApi'

const App = () => {

// const [theme, setTheme] = useState("dark")

  return (
    <div >
       {/* <ContextApi theme={theme} setTheme={setTheme}/> */}
       <Nav3/>
       <Button/>

 {/* <Navbar/>
<Nav2/>
 <Routes>

<Route path='/' element={<Home/>}/>
<Route path='/About' element={<About/>}/>
<Route path='/Contact' element={<Contact/>}/>
<Route path='/Login' element={<Login/>}/>
<Route path='/Product' element={<Product/>}/>
<Route path='/Courses' element={<Courses/>}/>
<Route path='/About/:id' element={<CourseDetail/>}/>
    

<Route path='/Signup' element={<Signup/>}/>

<Route path='/Signup/Men' element={<Men/>}/>
<Route path='/Signup/Women' element={<Women/>}/>
<Route path='/Signup/Kids' element={<Kids/>}/>




<Route path='/*' element={<NotFound/>}/>



 </Routes>
 <Footer/> */}

 
    </div>
  )
}

export default App

//  onMouseOver={(e) => e.currentTarget.stop()}
//     onMouseOut={(e) => e.currentTarget.start()}