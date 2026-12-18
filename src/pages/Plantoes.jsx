import { useEffect, useState } from 'react'
import FiltroTurno from '../components/FiltroTurno'
import PlantaoCard from '../components/PlantaoCard'
import { listarPlantoes } from '../services/plantoes'

export default function Plantoes() {
  const [plantoes, setPlantoes] = useState([])
  const [filtro, setFiltro] = useState('Todos')

  useEffect(() => {
    listarPlantoes().then(setPlantoes)
  }, [])

  const filtrados = plantoes.filter((plantao) => {
    if (filtro === 'Todos') return true
    if (filtro === 'Urgente') return plantao.urgente
    return plantao.turno === filtro
  })

  return (
    <>
      <FiltroTurno filtro={filtro} onChange={setFiltro} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtrados.map((plantao) => (
          <PlantaoCard key={plantao.id} plantao={plantao} />
        ))}
      </div>
    </>
  )
}
