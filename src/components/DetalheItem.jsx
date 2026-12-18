export default function DetalheItem({ label, value }) {
  return (
    <div className="flex flex-col border-t border-neutral-300 py-2 sm:flex-row sm:gap-4">
      <dt className="font-bold sm:w-40">{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}
