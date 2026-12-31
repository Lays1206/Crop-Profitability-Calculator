import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import App from './App'
import Home from './pages/Home'
import About from './pages/About'
import Crops from './pages/Crops'
import CropDetail from './pages/CropDetail'
import Fertilizer from './pages/Fertilizer'
import Calculate from './pages/Calculate'
import NotFound from './pages/NotFound'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="crops" element={<Crops />} />
        <Route path="crops/:cropId" element={<CropDetail />} />
        <Route path="fertilizer" element={<Fertilizer />} />
        <Route path="calculate" element={<Calculate />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>,
)
