import { useEffect, useState } from 'react'
import PlantaoCard from '../components/PlantaoCard'
import { listarPlantoes } from '../services/plantoes'

export default function Plantoes() {
  const [plantoes, setPlantoes] = useState([])

  useEffect(() => {
    listarPlantoes().then(setPlantoes)
  }, [])

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {plantoes.map((plantao) => (
        <PlantaoCard key={plantao.id} plantao={plantao} />
      ))}
    </div>
  )
}
