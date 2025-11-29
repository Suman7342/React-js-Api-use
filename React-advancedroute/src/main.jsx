import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Themedat from './Context/Themedat.jsx'
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Themedat>
<App />
    </Themedat>
         
   
    
    </BrowserRouter>
    
  </StrictMode>,
)
