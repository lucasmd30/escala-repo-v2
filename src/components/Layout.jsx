import { Outlet } from 'react-router'
import Header from './Header'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 p-4">
        <Outlet />
      </main>
      <footer className="p-6 text-center text-sm text-neutral-500">
        Escala · protótipo DSW2 · Daniel Gidrão e Lucas Martinez
      </footer>
    </div>
  )
}
