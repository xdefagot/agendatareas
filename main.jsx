import { createRoot } from 'react-dom/client'
import Tareas from './Tareas.jsx'
import "bootstrap/dist/css/bootstrap.min.css"
import "./tareas.css"
import "./index.css"

createRoot(document.getElementById('root')).render(
  <>
    <Tareas/>
  </>
)
