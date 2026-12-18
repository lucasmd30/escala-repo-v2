const filtros = ['Todos', 'Diurno', 'Noturno', '24h', 'Urgente']

export default function FiltroTurno({ filtro, onChange }) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {filtros.map((nome) => (
        <button
          key={nome}
          onClick={() => onChange(nome)}
          className={
            filtro === nome
              ? 'bg-escala px-4 py-2 text-white'
              : 'border border-neutral-300 bg-white px-4 py-2 hover:border-neutral-800'
          }
        >
          {nome}
        </button>
      ))}
    </div>
  )
}
