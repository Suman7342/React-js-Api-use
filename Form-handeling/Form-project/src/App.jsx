
import Apis from './Apis'
import './App.css'
import Card from './Card'
import Hero from './Component/Hero'
import Form from './Form'
import Gallery from './Gallery'
import LocalStorage from './LocalStorage'
import Navbar from './Navbar'
import Task from './Task'
import Useefet from './Useefet'


const App = () => {
  return (
    <div  className=' w-[100%] h-screen flex item-center bg-[#E5F3FF] '>
    {/* <Card/> */}
    {/* <Form/> */}
    {/* <Task/> */}
    {/* <LocalStorage/> */}
    {/* <Apis/> */}
    {/* <Useefet/> */}
    <Navbar/>
    {/* <Gallery/> */}
    <Hero/>
    </div>
  )
}

export default App