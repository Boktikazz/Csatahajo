import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HajokPage from './pages/HajokPage'
import HajoReszletekPage from './pages/HajoReszletekPage'
import DenmarkStraitPage from './pages/DenmarkStraitPage'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HajokPage />} />
        <Route path="/hajo/:name" element={<HajoReszletekPage />} />
        <Route path="/denmark-strait" element={<DenmarkStraitPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App