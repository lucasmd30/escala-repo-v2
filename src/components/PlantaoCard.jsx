import Button from './Button'
import { formatDate, formatDistancia, formatHorario, formatValor } from '../utils/utils'

export default function PlantaoCard({ plantao }) {
  return (
    <article className="flex h-full flex-col gap-1 border border-neutral-300 bg-white p-4">
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="border border-neutral-800 px-1.5 py-0.5">{plantao.turno}</span>
        {plantao.urgente ? (
          <span className="border border-escala px-1.5 py-0.5 text-escala">Urgente</span>
        ) : null}
      </div>

      <h3 className="mt-1 text-lg font-bold">{plantao.hospital}</h3>

      <p className="font-bold">
        {formatDate(plantao.data)} · {formatHorario(plantao)}
      </p>
      <p>
        {plantao.especialidade} · {plantao.setor}
      </p>
      {plantao.distancia_km !== null && <p className="text-neutral-500">{formatDistancia(plantao.distancia_km)}</p>}
      <p className="text-neutral-500">Publicado por {plantao.medico_nome}</p>

      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
        <p className="text-lg font-bold">{formatValor(plantao.valor)}</p>
        <Button label="Ver detalhes" color="primary" link={`/plantoes/${plantao.id}`} />
      </div>
    </article>
  )
}
