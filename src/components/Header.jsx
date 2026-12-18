import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { getMedicoLogado, sairMedico } from '../utils/utils'

const links = [
  { to: '/', label: 'Plantões' },
  { to: '/publicar', label: 'Publicar' },
  { to: '/meus-plantoes', label: 'Meus plantões' },
]

export default function Header() {
  const navigate = useNavigate()
  const medico = getMedicoLogado()
  const [menuAberto, setMenuAberto] = useState(false)

  function sair() {
    sairMedico()
    setMenuAberto(false)
    navigate('/')
  }

  return (
    <header className="bg-escala text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 p-4">
        <Link to="/" className="text-2xl font-bold">
          escala
        </Link>
        <button
          onClick={() => setMenuAberto(!menuAberto)}
          className="text-2xl sm:hidden"
          aria-label="Abrir menu"
        >
          ☰
        </button>
        <nav
          className={`${menuAberto ? 'flex' : 'hidden'} w-full flex-col gap-2 sm:flex sm:w-auto sm:flex-row sm:gap-4`}
        >
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              onClick={() => setMenuAberto(false)}
              className={({ isActive }) =>
                isActive ? 'font-bold underline' : 'hover:underline'
              }
            >
              {label}
            </NavLink>
          ))}
          {medico && (
            <button onClick={sair} className="text-left hover:underline">
              Sair ({medico.nome})
            </button>
          )}
          {!medico && (
            <NavLink
              to="/login"
              onClick={() => setMenuAberto(false)}
              className={({ isActive }) =>
                isActive ? 'font-bold underline' : 'hover:underline'
              }
            >
              Entrar
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}
