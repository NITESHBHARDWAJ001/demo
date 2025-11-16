import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-black/40 border-b border-white/10">
      <div className="container flex items-center justify-between py-4">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-display text-2xl font-bold"
        >
          <NavLink to="/" className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            WebDesino
          </NavLink>
        </motion.div>
        
        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-all hover:text-cyanAccent relative group ${
                  isActive ? 'text-cyanAccent' : 'text-slate-300'
                }`
              }
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyanAccent group-hover:w-full transition-all duration-300" />
            </NavLink>
          ))}
          <a href="/contact" className="btn-primary text-sm px-5 py-2">Get Proposal</a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 w-8"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 8 : 0 }}
            className="block h-0.5 w-full bg-white"
          />
          <motion.span
            animate={{ opacity: mobileOpen ? 0 : 1 }}
            className="block h-0.5 w-full bg-white"
          />
          <motion.span
            animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -8 : 0 }}
            className="block h-0.5 w-full bg-white"
          />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-white/10 bg-black/60 backdrop-blur-lg"
        >
          <div className="container py-4 flex flex-col gap-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-2 text-base font-medium transition ${
                    isActive ? 'text-cyanAccent' : 'text-slate-300'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a href="/contact" className="btn-primary mt-2 text-center">Get Proposal</a>
          </div>
        </motion.nav>
      )}
    </header>
  )
}
