import { formatDate, formatHorario, formatValor } from '../utils/utils'

export default function PlantaoResumo({ plantao, status, children }) {
  return (
    <article className="mb-4 flex flex-col gap-1 border border-neutral-300 bg-white p-4">
      <span className="w-fit border border-neutral-800 px-1.5 py-0.5 text-xs">{status}</span>
      <h3 className="mt-1 text-lg font-bold">{plantao.hospital}</h3>
      <p>
        {formatDate(plantao.data)} · {formatHorario(plantao)} · {formatValor(plantao.valor)}
      </p>
      <p>
        {plantao.especialidade} · {plantao.setor}
      </p>
      {children}
    </article>
  )
}
