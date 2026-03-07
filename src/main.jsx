import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppHenry from './App.jsx'
import Login from './views/Login.jsx'
import Registro from './views/Registro.jsx'
import Producto from './views/Producto.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Producto />
  </StrictMode>,
)
