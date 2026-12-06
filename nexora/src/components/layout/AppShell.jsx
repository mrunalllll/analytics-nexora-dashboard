import { useState } from 'react'
import AmbientBackground from './AmbientBackground'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function AppShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <AmbientBackground />
      <Sidebar mobileOpen={menuOpen} onMobileClose={() => setMenuOpen(false)} />
      <div className="lg:pl-[17rem]">
        <Topbar onOpenMenu={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-[1440px] px-4 pb-14 pt-2 sm:px-8">{children}</main>
      </div>
    </>
  )
}
