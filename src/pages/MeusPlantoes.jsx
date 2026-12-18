import { useEffect, useState } from 'react'
import MessageBanner from '../components/MessageBanner'
import PlantaoPublicado from '../components/PlantaoPublicado'
import PlantaoResumo from '../components/PlantaoResumo'
import PrecisaLogin from '../components/PrecisaLogin'
import { getMedicoLogado } from '../utils/utils'

export default function MeusPlantoes() {
  const medico = getMedicoLogado()
  const [publicados, setPublicados] = useState([])
  const [assumidos, setAssumidos] = useState([])
  const [message, setMessage] = useState(null)

  async function fetchPlantoes() {
    const publicadosResponse = await fetch('http://localhost:5000/plantao?medico_id=' + medico.id)
    if (publicadosResponse.status === 200) {
      setPublicados(await publicadosResponse.json())
    }
    const assumidosResponse = await fetch('http://localhost:5000/plantao?assumido_por_id=' + medico.id)
    if (assumidosResponse.status === 200) {
      setAssumidos(await assumidosResponse.json())
    }
  }

  useEffect(() => {
    if (medico) {
      fetchPlantoes()
    }
  }, [])

  function aceitarCandidato() {
    setMessage({ type: 'info', content: 'Candidato aceito' })
    fetchPlantoes()
  }

  return (
    <div className="max-w-lg">
      <h1 className="mb-4 text-2xl font-bold">Meus plantões</h1>

      {!medico && <PrecisaLogin acao="ver seus plantões" />}

      {medico && (
        <>
          {message && <MessageBanner type={message.type} content={message.content} />}

          <h2 className="mb-2 text-xl font-bold">Publicados por mim</h2>
          {publicados.length === 0 && <p className="mb-4">Nenhum plantão publicado</p>}
          {publicados.map((plantao) => (
            <PlantaoPublicado key={plantao.id} plantao={plantao} onAceito={aceitarCandidato} />
          ))}

          <h2 className="mb-2 text-xl font-bold">Assumidos por mim</h2>
          {assumidos.length === 0 && <p className="mb-4">Nenhum plantão assumido</p>}
          {assumidos.map((plantao) => (
            <PlantaoResumo key={plantao.id} plantao={plantao} status="Confirmado">
              <p>Repassado por {plantao.medico_nome}</p>
            </PlantaoResumo>
          ))}
        </>
      )}
    </div>
  )
}
