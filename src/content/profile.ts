export type TextSegment = {
  text: string
  emphasis?: 'strong' | 'sky'
}

export const accent = '#2563EB'

export const heroChips = ['Québec, Canada', 'Poste permanent', 'Backend / Full Stack / GenAI']

export const name = {
  line1: 'CLÉMENT',
  line2: 'OZOR',
}

export const eyebrow = 'Développeur backend, full stack & IA générative'

export const handwrittenTagline = ['Agents IA autonomes', 'pour des usages concrets']

export const pitch: TextSegment[] = [
  { text: 'Je développe des services backend en ' },
  { text: 'Go chez Thales', emphasis: 'strong' },
  { text: ', sur la Combat Digital Platform. Mes projets personnels portent sur les assistants documentaires RAG et les agents IA autonomes : orchestration, utilisation d’outils et exécution d’actions avec permissions, budgets et validations.' },
]

export const availability = 'Recherche un poste permanent à Québec'

export const currentRole = {
  label: 'Actuellement',
  description: 'Backend Software Engineer chez Thales, sur les services Go de la Combat Digital Platform',
}

export const heroCtas = {
  primary: { label: 'Voir mes projets', href: '#projets' },
  secondary: { label: 'Échangeons sur votre poste', href: '#contact' },
  contact: { label: 'Me contacter', href: '#contact' },
}

export const techMarquee = [
  'Go',
  'Python',
  'TypeScript',
  'LangGraph',
  'LangChain',
  'ChromaDB',
  'PostgreSQL',
  'Docker',
  'GitLab CI',
  'Next.js',
  'C++',
  'Kubernetes',
]

export const contactHeading: TextSegment[] = [
  { text: 'Un projet backend, full stack ou GenAI Engineering ? ' },
  { text: 'Parlons-en.', emphasis: 'sky' },
]

export const footerTagline = 'build GenAI for real-world impact'
export const footerCopyright = '© 2026 Clément Ozor | Software Engineer Backend / Full Stack / GenAI'

// Shared by every contact surface; keep engagement terms in one place.
export const engagementSummary = {
  fr: 'Je recherche un poste permanent en backend, full stack ou GenAI à Québec, Canada. Contactez-moi pour en discuter.',
  en: 'Seeking a permanent backend, full-stack or GenAI position in Québec City, Canada. Get in touch to discuss your opportunity.',
}
