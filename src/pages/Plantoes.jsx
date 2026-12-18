import { useEffect, useState } from 'react'
import FiltroTurno from '../components/FiltroTurno'
import PlantaoCard from '../components/PlantaoCard'

export default function Plantoes() {
  const [plantoes, setPlantoes] = useState([])
  const [filtro, setFiltro] = useState('Todos')

  useEffect(() => {
    async function fetchPlantoes(query) {
      const response = await fetch('http://localhost:5000/plantao' + query)
      if (response.status === 200) {
        setPlantoes(await response.json())
      }
    }
    fetchPlantoes('')
    navigator.geolocation.getCurrentPosition((pos) => {
      fetchPlantoes(`?lat=${pos.coords.latitude}&lng=${pos.coords.longitude}`)
    })
  }, [])

  const filtrados = plantoes.filter((plantao) => {
    if (filtro === 'Todos') return true
    if (filtro === 'Urgente') return plantao.urgente
    return plantao.turno === filtro
  })

  return (
    <>
      <FiltroTurno filtro={filtro} onChange={setFiltro} />

      {filtrados.length === 0 && <p>Nenhum plantão disponível</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtrados.map((plantao) => (
          <PlantaoCard key={plantao.id} plantao={plantao} />
        ))}
      </div>
    </>
  )
}
