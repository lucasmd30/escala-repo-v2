import { Outlet } from 'react-router'
import Header from './Header'

export default function Layout() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-5xl p-4">
        <Outlet />
      </main>
    </>
  )
}
