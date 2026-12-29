import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/base.css'
import './styles/hero.css'
import './styles/navigation.css'
import './styles/routine.css'
import './styles/dose.css'
import './styles/footer.css'
import './styles/collections.css'
import './styles/responsive.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
