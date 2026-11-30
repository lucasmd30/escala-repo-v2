import { Link } from 'react-router'

export default function PlantaoCard({ plantao }) {
  return (
    <article className="flex h-full flex-col gap-1 border border-neutral-300 bg-white p-4">
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="border border-neutral-800 px-1.5 py-0.5">{plantao.turno}</span>
        {plantao.urgente && (
          <span className="border border-escala px-1.5 py-0.5 text-escala">Urgente</span>
        )}
      </div>

      <h3 className="mt-1 text-lg font-bold">{plantao.hospital}</h3>

      <p className="font-bold">
        {plantao.data} · {plantao.horario}
      </p>
      <p>
        {plantao.especialidade} · {plantao.setor}
      </p>
      <p className="text-neutral-500">{plantao.distancia} de você</p>

      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
        <p className="text-lg font-bold">{plantao.valor}</p>
        <Link
          to={`/plantoes/${plantao.id}`}
          className="bg-escala px-4 py-2 text-white hover:opacity-90"
        >
          Ver detalhes
        </Link>
      </div>
    </article>
  )
}
