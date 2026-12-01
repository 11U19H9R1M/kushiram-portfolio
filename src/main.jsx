import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/dm-sans'
import './index.css'
import './styles/global.css'
import './styles/animations.css'
import './styles/portfolio-enhancements.css'
import './styles/services.css'
import './styles/workspace-interactions.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
