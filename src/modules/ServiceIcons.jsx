// Service-specific animated icon components
import { motion } from 'framer-motion'

export const WebDevIcon = () => (
  <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
    <motion.rect x="6" y="10" width="36" height="28" rx="2" stroke="currentColor" strokeWidth="2"
      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, repeat: Infinity }} />
    <motion.path d="M16 22L20 26L16 30" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      animate={{ x: [0, 2, 0] }} transition={{ duration: 1.5, repeat: Infinity }} />
    <motion.line x1="24" y1="22" x2="28" y2="30" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round"
      animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.2, repeat: Infinity }} />
  </svg>
)

export const MobileIcon = () => (
  <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
    <motion.rect x="14" y="6" width="20" height="36" rx="3" stroke="currentColor" strokeWidth="2"
      animate={{ y: [0, -2, 0] }} transition={{ duration: 2, repeat: Infinity }} />
    <motion.circle cx="24" cy="37" r="2" fill="#3B82F6"
      animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }} />
    <motion.rect x="18" y="12" width="12" height="18" rx="1" fill="#38BDF8" opacity="0.3"
      animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity }} />
  </svg>
)

export const UIUXIcon = () => (
  <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
    <motion.path d="M10 20C10 15 15 10 24 10C33 10 38 15 38 20C38 25 33 30 24 30C15 30 10 25 10 20Z" 
      stroke="currentColor" strokeWidth="2"
      animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity }} />
    <motion.circle cx="24" cy="20" r="4" fill="#3B82F6"
      animate={{ r: [4, 5, 4] }} transition={{ duration: 2, repeat: Infinity }} />
    <motion.path d="M18 32L24 38L30 32" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round"
      animate={{ y: [0, 2, 0] }} transition={{ duration: 1.5, repeat: Infinity }} />
  </svg>
)

export const AIMLIcon = () => (
  <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
    <motion.circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4"
      animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />
    <motion.circle cx="24" cy="24" r="6" fill="#3B82F6"
      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} />
    <motion.circle cx="24" cy="10" r="3" fill="#38BDF8"
      animate={{ y: [0, 2, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }} />
    <motion.circle cx="38" cy="24" r="3" fill="#38BDF8"
      animate={{ x: [0, 2, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }} />
    <motion.circle cx="24" cy="38" r="3" fill="#38BDF8"
      animate={{ y: [0, -2, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }} />
    <motion.circle cx="10" cy="24" r="3" fill="#38BDF8"
      animate={{ x: [0, -2, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.9 }} />
  </svg>
)

export const CloudIcon = () => (
  <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
    <motion.path 
      d="M36 28C39 28 42 25 42 22C42 19 39 16 36 16C36 11 32 6 24 6C16 6 12 11 12 16C9 16 6 19 6 22C6 25 9 28 12 28H36Z"
      fill="#3B82F6" opacity="0.2"
      animate={{ y: [0, -3, 0] }} transition={{ duration: 3, repeat: Infinity }} />
    <motion.path 
      d="M20 32L24 36L28 32"
      stroke="#38BDF8" strokeWidth="2" strokeLinecap="round"
      animate={{ y: [0, 2, 0], opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
  </svg>
)

export const AutomationIcon = () => (
  <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
    <motion.rect x="8" y="18" width="10" height="12" rx="2" fill="#3B82F6" opacity="0.3"
      animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }} />
    <motion.rect x="30" y="18" width="10" height="12" rx="2" fill="#3B82F6" opacity="0.3"
      animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }} />
    <motion.path d="M18 24H30" stroke="#38BDF8" strokeWidth="2"
      animate={{ scaleX: [1, 1.1, 1] }} transition={{ duration: 1, repeat: Infinity }} />
    <motion.circle cx="24" cy="24" r="3" fill="#38BDF8"
      animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1, repeat: Infinity }} />
  </svg>
)
