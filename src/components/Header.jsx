import { useState } from 'react'
import { Link, NavLink } from 'react-router'

const links = [
  { to: '/', label: 'Plantões' },
  { to: '/publicar', label: 'Publicar' },
  { to: '/meus-plantoes', label: 'Meus plantões' },
]

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false)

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
        </nav>
      </div>
    </header>
  )
}
