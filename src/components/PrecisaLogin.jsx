import Button from './Button'
import MessageBanner from './MessageBanner'

export default function PrecisaLogin({ acao }) {
  return (
    <div className="flex flex-col">
      <MessageBanner type="warning" content={`Entre para ${acao}`} />
      <Button label="Entrar" color="primary" link="/login" />
    </div>
  )
}
