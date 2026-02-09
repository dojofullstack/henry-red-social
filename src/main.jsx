import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppHenry from './App.jsx'
import Login from './views/Login.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Login/>
  </StrictMode>,
)
