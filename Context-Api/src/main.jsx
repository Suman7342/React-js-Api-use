import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import { PostDataContext } from './Themecontext.jsx'
import { PostDataProvider } from './Context/PostDataContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>

{/* <PostDataContext.Provider value={{name:"suman",age:25}}>

<App />


</PostDataContext.Provider> */}

<PostDataProvider>
<App/>
</PostDataProvider>
   
  

    
  </StrictMode>,
)
