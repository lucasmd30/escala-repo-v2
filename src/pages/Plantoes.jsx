import { useEffect, useState } from 'react'
import PlantaoCard from '../components/PlantaoCard'
import { listarPlantoes } from '../services/plantoes'

export default function Plantoes() {
  const [plantoes, setPlantoes] = useState(null)

  useEffect(() => {
    listarPlantoes().then(setPlantoes)
  }, [])

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Plantões disponíveis</h1>

      {plantoes === null ? (
        <p>Carregando...</p>
      ) : (
        <>
          <p className="mb-4">{plantoes.length} plantões encontrados</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {plantoes.map((plantao) => (
              <PlantaoCard key={plantao.id} plantao={plantao} />
            ))}
          </div>
        </>
      )}
    </>
  )
}
