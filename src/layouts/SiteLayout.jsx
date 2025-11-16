import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from '../modules/Navbar.jsx'
import Footer from '../modules/Footer.jsx'
import GradientBlobs from '../modules/GradientBlobs.jsx'
import CustomCursor from '../modules/CustomCursor.jsx'

export default function SiteLayout() {
  const location = useLocation()
  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <CustomCursor />
      <GradientBlobs />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative z-10"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
