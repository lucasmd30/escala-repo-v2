import { useState } from 'react'
import { useNavigate } from 'react-router'
import Button from '../components/Button'
import DadosMedico from '../components/DadosMedico'
import FormInput from '../components/FormInput'
import MessageBanner from '../components/MessageBanner'
import { setMedicoLogado } from '../utils/utils'

const medicoVazio = { nome: '', telefone: '', crm: '' }

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [medico, setMedico] = useState(medicoVazio)
  const [cadastro, setCadastro] = useState(false)
  const [message, setMessage] = useState(null)

  function alterarEmail(e) {
    setEmail(e.target.value)
    setCadastro(false)
  }

  function alterarMedico(campo, valorCampo) {
    setMedico({ ...medico, [campo]: valorCampo })
  }

  function entrarComo(medicoLogado) {
    setMedicoLogado(medicoLogado)
    navigate('/')
  }

  async function entrar() {
    setMessage(null)
    if (email.trim().length === 0) {
      setMessage({ type: 'error', content: 'Digite um e-mail válido' })
      return
    }
    const response = await fetch('http://localhost:5000/medico?email=' + encodeURIComponent(email))
    if (response.status === 200) {
      entrarComo(await response.json())
      return
    }
    setCadastro(true)
  }

  async function cadastrar() {
    if ([medico.nome, medico.telefone, medico.crm].some((campo) => campo.trim().length === 0)) {
      setMessage({ type: 'error', content: 'Preencha todos os campos' })
      return
    }
    const response = await fetch('http://localhost:5000/medico', {
      headers: { 'Content-Type': 'application/json' },
      method: 'PUT',
      body: JSON.stringify({ ...medico, email }),
    })
    if (response.status === 200) {
      entrarComo(await response.json())
      return
    }
    setMessage({ type: 'error', content: 'Erro ao cadastrar' })
  }

  return (
    <div className="max-w-lg">
      <h1 className="mb-4 text-2xl font-bold">Entrar</h1>

      {message && <MessageBanner type={message.type} content={message.content} />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormInput id="email" label="E-mail" value={email} type="email" size="full" onChange={alterarEmail} />

        {!cadastro && (
          <div className="flex flex-col sm:col-span-2">
            <Button label="Entrar" color="primary" action={entrar} />
          </div>
        )}

        {cadastro && (
          <>
            <div className="sm:col-span-2">
              <MessageBanner type="warning" content="Nenhum cadastro encontrado. Preencha seus dados para criar sua conta" />
            </div>
            <DadosMedico medico={medico} onChange={alterarMedico} />
            <div className="flex flex-col sm:col-span-2">
              <Button label="Cadastrar e entrar" color="primary" action={cadastrar} />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
