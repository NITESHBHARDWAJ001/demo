// Premium Color Palette for WebDesino
// Carefully curated color combinations for maximum visual impact

export const gradients = {
  // Primary brand gradients
  primary: 'from-cyan-400 via-blue-500 to-violet-500',
  primaryGlow: 'from-cyan-400/40 via-blue-500/35 to-violet-500/30',
  
  // Hero section gradients
  heroBlob1: 'from-blue-400/40 via-cyan-400/35 to-teal-500/30',
  heroBlob2: 'from-violet-500/25 via-purple-500/20 to-fuchsia-500/25',
  heroBlob3: 'from-emerald-400/30 via-cyan-500/25 to-sky-500/25',
  heroTitle: 'from-cyan-400 via-blue-500 to-violet-500',
  heroCTA: 'from-cyan-500 via-blue-600 to-violet-600',
  heroCard: 'from-blue-500/15 via-violet-500/10 to-fuchsia-500/15',
  
  // Service-specific gradients
  webDev: 'from-cyan-500 via-blue-600 to-indigo-600',
  mobile: 'from-emerald-500 via-teal-500 to-cyan-500',
  uiux: 'from-violet-500 via-purple-500 to-fuchsia-500',
  aiml: 'from-orange-500 via-red-500 to-pink-500',
  cloud: 'from-sky-400 via-blue-500 to-indigo-500',
  automation: 'from-yellow-500 via-orange-500 to-red-500',
  
  // Button gradients
  primaryBtn: 'from-cyan-500 via-blue-600 to-violet-600',
  secondaryBtn: 'from-emerald-500 via-cyan-500 to-blue-600',
  accentBtn: 'from-violet-500 via-purple-600 to-fuchsia-600',
  
  // Card hover effects
  cardGlow: 'from-cyan-500/25 via-violet-500/20 to-fuchsia-500/25',
  cardAccent: 'from-emerald-400 via-cyan-500 to-blue-600',
  
  // Team member accents
  teamBorder: 'from-cyan-400 via-blue-500 via-violet-500 to-fuchsia-500',
  
  // Vision section colors
  vision1: 'from-orange-500 to-red-500',
  vision2: 'from-blue-500 to-cyan-500',
  vision3: 'from-purple-500 to-pink-500',
  vision4: 'from-green-500 to-emerald-500',
  vision5: 'from-yellow-500 to-orange-500',
  vision6: 'from-indigo-500 to-purple-500',
}

export const shadows = {
  primary: 'shadow-xl shadow-blue-500/30',
  primaryHover: '0 20px 40px -12px rgba(59, 130, 246, 0.6)',
  secondary: 'shadow-xl shadow-cyan-500/30',
  secondaryHover: '0 20px 40px -12px rgba(6, 182, 212, 0.6)',
  accent: 'shadow-xl shadow-violet-500/30',
  accentHover: '0 20px 40px -12px rgba(139, 92, 246, 0.6)',
  hero: 'shadow-2xl shadow-blue-500/20',
  heroHover: '0 25px 50px -12px rgba(59, 130, 246, 0.5)',
}

export const borders = {
  subtle: 'border-white/10',
  medium: 'border-white/20',
  strong: 'border-white/30',
}

export const backgrounds = {
  glass: 'bg-white/5',
  glassGradient: 'bg-gradient-to-br from-white/5 to-white/[0.02]',
  darkSection: 'bg-gradient-to-b from-black via-gray-900 to-black',
  lightSection: 'bg-gradient-to-b from-transparent via-slate-900/20 to-transparent',
}

export const text = {
  gradientPrimary: 'bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent',
  gradientAccent: 'bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent',
  gradientFull: 'bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent',
}

// Service color mapping
export const serviceColors = {
  'web-development': gradients.webDev,
  'mobile-development': gradients.mobile,
  'ui-ux-design': gradients.uiux,
  'ai-ml': gradients.aiml,
  'cloud-solutions': gradients.cloud,
  'automation': gradients.automation,
}
