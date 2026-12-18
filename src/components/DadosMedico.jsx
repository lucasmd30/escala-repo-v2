import FormInput from './FormInput'

export default function DadosMedico({ medico, onChange }) {
  return (
    <>
      <FormInput id="nome" label="Nome" value={medico.nome} type="text" size="full" onChange={(e) => onChange('nome', e.target.value)} />
      <FormInput id="telefone" label="Telefone" value={medico.telefone} type="text" size="half" onChange={(e) => onChange('telefone', e.target.value)} />
      <FormInput id="crm" label="CRM" value={medico.crm} type="text" size="half" onChange={(e) => onChange('crm', e.target.value)} />
    </>
  )
}
