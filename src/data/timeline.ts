export type Milestone = { date: string; title: string; summary: string; status: 'done' | 'now' | 'next'; details?: string[]; image?: string; links?: { label: string; href: string }[] }
export const timeline: Milestone[] = [
  { date: '2025', title: 'The beginning', status: 'done', summary: 'Started the B.Tech in Artificial Intelligence at Kathmandu University.',
    details: ['September 2025: first semester of a four-year programme.', '[Add a memory, a course, or a first project from this year.]'] },
  { date: '2026', title: 'Building', status: 'now', summary: 'Developing programming skills, strengthening computer science foundations, exploring AI systems, and building projects.',
    details: ['Built Fusion 1.0, then Fusion 2.0 with embedding-based similarity and an epistemic-state fusion layer.', 'Ran Fusion’s first evaluation on MMLU, a small sample that is a starting point rather than a benchmark claim.'] },
  { date: 'Next', title: 'In progress', status: 'next', summary: 'Deepening expertise in AI, software engineering, research, and intelligent systems.',
    details: ['Direction, not achievement: a path towards LLM engineering.'] },
]
