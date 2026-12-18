import Button from './Button'

export default function CandidatoItem({ candidatura, onAceitar }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-300 py-2">
      <span>
        {candidatura.medico_nome} · CRM {candidatura.medico_crm} · {candidatura.medico_telefone}
      </span>
      <Button label="Aceitar" color="primary" action={onAceitar} />
    </li>
  )
}
