import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import Button from '../components/Button'
import DetalheItem from '../components/DetalheItem'
import MessageBanner from '../components/MessageBanner'
import PrecisaLogin from '../components/PrecisaLogin'
import { formatDate, formatHorario, formatValor, getMedicoLogado } from '../utils/utils'

export default function DetalhePlantao() {
  const { id } = useParams()
  const medico = getMedicoLogado()
  const [plantao, setPlantao] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    async function fetchPlantao() {
      const response = await fetch('http://localhost:5000/plantao?id=' + id)
      if (response.status === 200) {
        setPlantao(await response.json())
      } else {
        setNotFound(true)
      }
    }
    fetchPlantao()
  }, [id])

  async function candidatar() {
    const response = await fetch('http://localhost:5000/candidatura', {
      headers: { 'Content-Type': 'application/json' },
      method: 'PUT',
      body: JSON.stringify({
        plantao_id: plantao.id,
        medico_id: medico.id,
        data_candidatura: new Date().toISOString().split('T')[0],
      }),
    })
    if (response.status === 200) {
      setMessage({ type: 'info', content: 'Candidatura enviada. Aguarde a resposta de quem publicou' })
      return
    }
    if (response.status === 400) {
      setMessage({ type: 'error', content: await response.text() })
      return
    }
    setMessage({ type: 'error', content: 'Erro ao enviar candidatura' })
  }

  if (notFound) {
    return <MessageBanner type="error" content="Plantão não encontrado" />
  }

  if (!plantao) {
    return <p>Carregando...</p>
  }

  return (
    <div className="max-w-lg">
      <Link to="/" className="hover:underline">
        &larr; Voltar para os plantões
      </Link>

      <h1 className="mt-2 mb-4 text-2xl font-bold">{plantao.hospital}</h1>

      <dl className="mb-6 border-b border-neutral-300">
        <DetalheItem label="Endereço" value={plantao.endereco} />
        <DetalheItem label="Data" value={formatDate(plantao.data)} />
        <DetalheItem label="Horário" value={formatHorario(plantao)} />
        <DetalheItem label="Turno" value={plantao.urgente ? `${plantao.turno} · Urgente` : plantao.turno} />
        <DetalheItem label="Especialidade" value={plantao.especialidade} />
        <DetalheItem label="Setor" value={plantao.setor} />
        <DetalheItem label="Valor" value={formatValor(plantao.valor)} />
        <DetalheItem label="Publicado por" value={plantao.medico_nome} />
      </dl>

      {message && <MessageBanner type={message.type} content={message.content} />}

      {plantao.assumido_por_id && <MessageBanner type="warning" content={`Este plantão já foi assumido por ${plantao.assumido_por_nome}`} />}

      {!plantao.assumido_por_id && !medico && <PrecisaLogin acao="se candidatar a este plantão" />}

      {!plantao.assumido_por_id && medico && medico.id === plantao.medico_id && (
        <MessageBanner type="info" content="Você publicou este plantão. Veja os candidatos em Meus plantões" />
      )}

      {!plantao.assumido_por_id && medico && medico.id !== plantao.medico_id && (
        <div className="flex flex-col">
          <Button label="Candidatar-me" color="primary" action={candidatar} />
        </div>
      )}
    </div>
  )
}
