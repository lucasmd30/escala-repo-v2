import { Link, NavLink } from 'react-router'

const links = [
  { to: '/', label: 'Plantões' },
  { to: '/publicar', label: 'Publicar' },
  { to: '/meus-plantoes', label: 'Meus plantões' },
]

export default function Header() {
  return (
    <header className="bg-escala text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 p-4">
        <Link to="/" className="text-2xl font-bold">
          escala
        </Link>
        <nav className="flex flex-wrap gap-x-4 gap-y-1">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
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
