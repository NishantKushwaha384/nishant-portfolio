export type Article = { slug: string; title: string; category: string; date?: string; readMinutes?: number; body: string[]; related?: string[]; refs?: { label: string; href: string }[] }
const draft = ['[Draft: essay not yet written. Replace this with the article text.]']
export const articles: Article[] = [
  { slug: 'machine-understanding', title: 'What does it mean for a machine to understand?', category: 'Essay', body: draft, related: ['fusion'] },
  { slug: 'collaborating-models', title: 'Can intelligence emerge from collaboration between models?', category: 'Research reflection', body: draft, related: ['fusion'] },
  { slug: 'memory-identity', title: 'What is the relationship between memory and identity?', category: 'Essay', body: draft, related: ['mirror'] },
  { slug: 'world-representations', title: 'Can machines develop meaningful representations of the world?', category: 'Research reflection', body: draft },
  { slug: 'small-compute', title: 'How can we build useful AI with limited computational resources?', category: 'Technical', body: draft, related: ['fusion'] },
]
