import './App.css'
import Card from './Component/Card'
import Navbar from './Component/Navbar'


function App() {
  

  return (
    <div className='w-[300px] flex '>
   <Navbar user="amazon" rs="$120/hr" states="Mumbai/India" btn="Part-Time" btns="Senior-Level" ex="Senior UI/UX Designer" days="5 days ago" img="https://thumbs.dreamstime.com/b/amazon-logo-white-background-montreal-canada-july-printed-paper-98221126.jpg"/>
   <Navbar user="Google" rs="$150-220k" states="Kochi/India" btn="Part-Time" btns="Flexible-Shedule" ex="Graphic Designer" days="30 days ago" img="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/480px-Google_%22G%22_logo.svg.png"/>
   <Navbar user="Figma" rs="$200-250k" states="Bangalore/India" btn="Part-Time" btns="In Office " ex="UX Designer" days="5 days ago" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS62LVhts8-ERiNmlrfHQShVXasUYH38KKSRw&s"/>
     
      <Card/>
      
    </div>
  )
}

export default App
