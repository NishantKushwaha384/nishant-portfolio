export type TechItem = { name: string; note?: string }
export type TechGroup = { group: string; items: TechItem[] }
// Edit freely: add, remove or rename groups and items. List only what you genuinely use.
// `note` is optional: where you used it (a project, a course). Avoid levels or percentages.
export const tech: TechGroup[] = [
  { group: 'Languages', items: [
    { name: 'Python', note: 'Fusion' },
    { name: 'C++', note: 'Object-oriented programming coursework' },
    { name: 'JavaScript / TypeScript', note: 'Project development' },
    { name: 'SQL', note: 'Database coursework' },
    { name: 'HTML / CSS', note: 'Web development' },
    {name: 'Python libraries: NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn', note: 'Data analysis and machine learning'},
  ] },
  { group: 'AI and language models', items: [
    { name: 'LLM APIs (Groq / Llama, Gemini)', note: 'Fusion' },
    { name: 'Ollama (local models)', note: 'Fusion' },
    { name: 'sentence-transformers', note: 'Fusion 2.0 similarity' },
    { name: 'Google ADK', note: 'Agent building' },
  ] },
  { group: 'Backend', items: [
    { name: 'FastAPI', note: 'Fusion' },
    { name: 'Flask', note: 'Fusion 1.0' },
    { name: 'Node.js', note: 'Project development' },
    { name: 'Express.js', note: 'Project development' },
  ] },
  { group: 'Machine learning and AI', items: [
    { name: 'PyTorch', note: 'Project development' },
    { name: 'TensorFlow', note: 'Project development' },
    { name: 'Hugging Face Transformers', note: 'Project development' },
    { name: 'LangChain', note: 'Project development' },

  ] },
]