import { useEffect, useState } from 'react'
import CandidatoItem from './CandidatoItem'
import PlantaoResumo from './PlantaoResumo'

export default function PlantaoPublicado({ plantao, onAceito }) {
  const [candidaturas, setCandidaturas] = useState([])

  useEffect(() => {
    async function fetchCandidaturas() {
      const response = await fetch('http://localhost:5000/candidatura?plantao_id=' + plantao.id)
      if (response.status === 200) {
        setCandidaturas(await response.json())
      }
    }
    fetchCandidaturas()
  }, [plantao.id])

  async function aceitarCandidato(candidatura) {
    const response = await fetch('http://localhost:5000/plantao', {
      headers: { 'Content-Type': 'application/json' },
      method: 'PUT',
      body: JSON.stringify({ ...plantao, assumido_por_id: candidatura.medico_id }),
    })
    if (response.status === 200) {
      onAceito()
    }
  }

  if (plantao.assumido_por_id) {
    return (
      <PlantaoResumo plantao={plantao} status="Assumido">
        <p className="font-bold">Assumido por {plantao.assumido_por_nome}</p>
      </PlantaoResumo>
    )
  }

  return (
    <PlantaoResumo plantao={plantao} status="Aberto">
      <p className="mt-2 font-bold">Candidatos ({candidaturas.length})</p>
      <ul>
        {candidaturas.map((candidatura) => (
          <CandidatoItem key={candidatura.id} candidatura={candidatura} onAceitar={() => aceitarCandidato(candidatura)} />
        ))}
      </ul>
    </PlantaoResumo>
  )
}
