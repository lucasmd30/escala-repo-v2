import { useState } from 'react'
import FormInput from '../components/FormInput'

export default function Publicar() {
  const [hospital, setHospital] = useState('')
  const [especialidade, setEspecialidade] = useState('')
  const [setor, setSetor] = useState('')
  const [data, setData] = useState('')
  const [horaInicio, setHoraInicio] = useState('')
  const [horaFim, setHoraFim] = useState('')
  const [turno, setTurno] = useState('Diurno')
  const [valor, setValor] = useState('')
  const [urgente, setUrgente] = useState(false)
  const [message, setMessage] = useState('')

  function resetForm() {
    setHospital('')
    setEspecialidade('')
    setSetor('')
    setData('')
    setHoraInicio('')
    setHoraFim('')
    setTurno('Diurno')
    setValor('')
    setUrgente(false)
  }

  function publicarPlantao(e) {
    e.preventDefault()

    resetForm()
    setMessage('Plantão publicado')
  }

  return (
    <div className="max-w-lg">
      <h1 className="mb-4 text-2xl font-bold">Publicar plantão</h1>

      {message && (
        <p className="mb-4 border border-escala bg-white p-2 text-escala">{message}</p>
      )}

      <form onSubmit={publicarPlantao} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormInput id="hospital" label="Hospital" value={hospital} type="text" size="full" onChange={(e) => setHospital(e.target.value)} />
        <FormInput id="especialidade" label="Especialidade" value={especialidade} type="text" size="half" onChange={(e) => setEspecialidade(e.target.value)} />
        <FormInput id="setor" label="Setor" value={setor} type="text" size="half" onChange={(e) => setSetor(e.target.value)} />
        <FormInput id="data" label="Data" value={data} type="date" size="full" onChange={(e) => setData(e.target.value)} />
        <FormInput id="horaInicio" label="Início" value={horaInicio} type="time" size="half" onChange={(e) => setHoraInicio(e.target.value)} />
        <FormInput id="horaFim" label="Fim" value={horaFim} type="time" size="half" onChange={(e) => setHoraFim(e.target.value)} />

        <div className="flex flex-col gap-1">
          <label htmlFor="turno" className="font-bold">
            Turno
          </label>
          <select
            id="turno"
            value={turno}
            onChange={(e) => setTurno(e.target.value)}
            className="border border-neutral-300 bg-white p-2"
          >
            <option>Diurno</option>
            <option>Noturno</option>
            <option>24h</option>
          </select>
        </div>

        <FormInput id="valor" label="Valor (R$)" value={valor} type="number" size="half" onChange={(e) => setValor(e.target.value)} />

        <label className="flex items-center gap-2 sm:col-span-2">
          <input type="checkbox" checked={urgente} onChange={(e) => setUrgente(e.target.checked)} />
          Urgente
        </label>

        <button type="submit" className="bg-escala px-4 py-2 text-white hover:opacity-90 sm:col-span-2">
          Publicar plantão
        </button>
      </form>
    </div>
  )
}
