import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import MedAssistArchitecture from './MedAssist_Architecture'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <MedAssistArchitecture />
  </StrictMode>,
)
