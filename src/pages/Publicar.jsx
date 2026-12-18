import { useEffect, useState } from 'react'
import Button from '../components/Button'
import FormInput from '../components/FormInput'
import FormSelect from '../components/FormSelect'
import MessageBanner from '../components/MessageBanner'
import PrecisaLogin from '../components/PrecisaLogin'
import { getMedicoLogado } from '../utils/utils'

export default function Publicar() {
  const medico = getMedicoLogado()
  const [hospitais, setHospitais] = useState([])
  const [hospitalId, setHospitalId] = useState('')
  const [especialidade, setEspecialidade] = useState('')
  const [setor, setSetor] = useState('')
  const [data, setData] = useState('')
  const [horaInicio, setHoraInicio] = useState('')
  const [horaFim, setHoraFim] = useState('')
  const [turno, setTurno] = useState('Diurno')
  const [valor, setValor] = useState('')
  const [urgente, setUrgente] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    async function fetchHospitais() {
      const response = await fetch('http://localhost:5000/hospital')
      if (response.status === 200) {
        setHospitais(await response.json())
      }
    }
    fetchHospitais()
  }, [])

  function resetForm() {
    setHospitalId('')
    setEspecialidade('')
    setSetor('')
    setData('')
    setHoraInicio('')
    setHoraFim('')
    setTurno('Diurno')
    setValor('')
    setUrgente(false)
  }

  async function publicarPlantao() {
    const campos = [hospitalId, especialidade, setor, data, horaInicio, horaFim, valor]
    if (campos.some((campo) => campo.trim().length === 0)) {
      setMessage({ type: 'error', content: 'Preencha todos os campos' })
      return
    }

    const response = await fetch('http://localhost:5000/plantao', {
      headers: { 'Content-Type': 'application/json' },
      method: 'PUT',
      body: JSON.stringify({
        hospital_id: hospitalId,
        especialidade,
        setor,
        data,
        hora_inicio: horaInicio,
        hora_fim: horaFim,
        turno,
        valor,
        urgente,
        medico_id: medico.id,
      }),
    })
    if (response.status === 200) {
      resetForm()
      setMessage({ type: 'info', content: 'Plantão publicado' })
      return
    }
    setMessage({ type: 'error', content: 'Erro ao publicar plantão' })
  }

  return (
    <div className="max-w-lg">
      <h1 className="mb-4 text-2xl font-bold">Publicar plantão</h1>

      {!medico && <PrecisaLogin acao="publicar um plantão" />}

      {medico && (
        <>
          {message && <MessageBanner type={message.type} content={message.content} />}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormSelect
              id="hospital"
              label="Hospital"
              value={hospitalId}
              options={[{ value: '', label: 'Selecione' }, ...hospitais.map((hospital) => ({ value: hospital.id, label: hospital.nome }))]}
              size="full"
              onChange={(e) => setHospitalId(e.target.value)}
            />
            <FormInput id="especialidade" label="Especialidade" value={especialidade} type="text" size="half" onChange={(e) => setEspecialidade(e.target.value)} />
            <FormInput id="setor" label="Setor" value={setor} type="text" size="half" onChange={(e) => setSetor(e.target.value)} />
            <FormInput id="data" label="Data" value={data} type="date" size="full" onChange={(e) => setData(e.target.value)} />
            <FormInput id="horaInicio" label="Início" value={horaInicio} type="time" size="half" onChange={(e) => setHoraInicio(e.target.value)} />
            <FormInput id="horaFim" label="Fim" value={horaFim} type="time" size="half" onChange={(e) => setHoraFim(e.target.value)} />
            <FormSelect id="turno" label="Turno" value={turno} options={['Diurno', 'Noturno', '24h'].map((opcao) => ({ value: opcao, label: opcao }))} size="half" onChange={(e) => setTurno(e.target.value)} />
            <FormInput id="valor" label="Valor (R$)" value={valor} type="number" size="half" onChange={(e) => setValor(e.target.value)} />

            <label className="flex items-center gap-2 sm:col-span-2">
              <input type="checkbox" checked={urgente} onChange={(e) => setUrgente(e.target.checked)} />
              Urgente
            </label>

            <div className="flex flex-col sm:col-span-2">
              <Button label="Publicar plantão" color="primary" action={publicarPlantao} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
