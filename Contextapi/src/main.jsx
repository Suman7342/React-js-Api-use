import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Provider1 from './Context/Provider1.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider1>
       <App />
    </Provider1>
     
   
    
  </StrictMode>,
)
