import React from 'react'
import { Routes ,Route} from 'react-router-dom'
import Home from './page/Home'
import About from './page/About'
import Footer from './page/Footer'
import Navnar from './Component/Navnar'


const App = () => {
  return (

  
<div>

<Navnar/>
<Routes>

<Route path='/' element={<Home />} />
<Route path='/About' element={<About />} />
<Route path='/Footer' element={<Footer/>} />

</Routes>
    </div>

    // sheriyns.com/about=/about
    // sheriyns.com/about=/about
  )
}

export default App