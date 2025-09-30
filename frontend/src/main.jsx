import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './pages/home'

//blibioteca "createRoot(document.getElementById('root')).render("
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home />
    
  </StrictMode>,
)


