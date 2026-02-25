import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import HomePage from './landing/home/HomePage'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <HomePage/>
    </div>
  </StrictMode>,
)
