import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ScrollToTop from './component/ScrollToTop.jsx'
import Apps from './Day-7.2/sectionD/User-List-Profile/apps.jsx'
// import Apps from './Day-7.2/sectionD/Three-Page-Website/Apps.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* <App /> */}
      {/* <Apps/> */}
      <Apps/>
      <ScrollToTop/>
    </BrowserRouter>
  </StrictMode>
)