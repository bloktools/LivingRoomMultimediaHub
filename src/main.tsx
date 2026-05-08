import { HashRouter, Routes, Route } from 'react-router'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import LocalVideo from './routes/LocalVideo.tsx'
import AppletDashboard from './routes/AppletDashboard.tsx'

createRoot(document.getElementById('root')!).render(
  <HashRouter>
    <Routes>
      <Route path="/" element={<App />}></Route>
      <Route path="/local_video" element={<LocalVideo />}></Route>
      <Route path="/applet_dashboard" element={<AppletDashboard />}></Route>
    </Routes>
  </HashRouter>
)
