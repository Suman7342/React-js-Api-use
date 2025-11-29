import './App.css'
import Section1 from './Component/Section1/Section1'
import Section2 from './Component/Section2/Section2'
// import Card from './Card'
import Navbar from './Navbar'

function App() {

  const user=[
    {
      img:"https://i.pinimg.com/736x/2c/84/01/2c840185326e28d262832f4ae13e5a1a.jpg",
      intro:"",
      tag:"Satisfied"
    },
    {
      img:"https://i.pinimg.com/736x/7c/64/af/7c64afa557cf85d000cfd2d97513c30e.jpg",
      intro:"",
      tag:"Underserved"
    },
    {
      img:"https://i.pinimg.com/736x/d8/03/ba/d803bac0dbc9823dc0a7f8ecb61eade7.jpg",
      intro:"",
      tag:"Underbanked"
    },
    {
      img:"https://i.pinimg.com/736x/ef/97/25/ef972507d073f998e8091814528e86d1.jpg",
      intro:"",
      tag:"Underbanked"
    }
  ]

  return (
    <div className=' bg-slate-200 h-full w-full'>
      <Navbar/>
      {/* <Card/> */}
      {/* <Card/> */}
      <Section1 user={user}/>
      <Section2/>
         

    </div>
  )
}

export default App
