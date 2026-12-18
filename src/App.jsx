import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Plantoes from './pages/Plantoes'
import Publicar from './pages/Publicar'
import MeusPlantoes from './pages/MeusPlantoes'
import DetalhePlantao from './pages/DetalhePlantao'
import Login from './pages/Login'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Plantoes />} />
          <Route path="/plantoes/:id" element={<DetalhePlantao />} />
          <Route path="/publicar" element={<Publicar />} />
          <Route path="/meus-plantoes" element={<MeusPlantoes />} />
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
