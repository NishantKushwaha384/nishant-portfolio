export type Project = {
  slug: string; title: string; kicker: string; summary: string; status: string; stack: string[]
  repo?: string; demo?: string; diagram?: string[]
  sections: { heading: string; body: string[] }[]
  history?: { date: string; note: string }[]
  media?: { src: string; alt: string; caption?: string }[]
}
export const projects: Project[] = [
  { slug: 'fusion', title: 'Fusion', kicker: 'Multi-model AI prototype', status: 'under development', stack: ['Python', 'FastAPI', 'Groq / Llama', 'Gemini', 'Ollama', 'sentence-transformers'],
    summary: 'A collaborative prototype exploring how multiple language models can work together on one answer.',
    repo: 'https://github.com/NishantKushwaha384/Fusion_1.0-prototype-',
    demo: 'https://nishantkushwaha384.github.io/Fusion_1.0-prototype-/fusion.html',
    diagram: ['Query', 'Classify query type', 'Dispatch to several LLMs', 'Fuse responses', 'Post-process answer'],
    sections: [
      { heading: 'Problem', body: ['One model has one set of blind spots. Can several models, combined carefully, answer better than any of them alone?'] },
      { heading: 'Approach', body: ['Fusion classifies each query, sends it to several providers, and merges the results with five fusion strategies. Version 2.0 adds an epistemic-state conditioned fusion layer built on a 2×2 state matrix, and replaces string matching with sentence-transformer similarity.'] },
      { heading: 'Evaluation', body: ['First evaluation: MMLU, generative and zero-shot, three questions per subject across all 57 subjects. Overall exact match was 66.67%, strongest in history, law and medicine, weakest in logic and machine learning.', 'Caveat: 171 questions is a small sample. Treat it as a first signal, not a leaderboard result.'] },
    {
  heading: 'Lessons learned',
  body: [
    'Building different versions of Fusion taught me that developing an AI system is not just about making things work, but understanding why they work and proving that they actually deliver value. I learned that combining multiple AI models does not necessarily produce better results, that consensus does not always mean correctness, and that disagreement can provide valuable insights. I also understood the importance of proper architecture, experimentation, benchmarking, evaluation metrics, and continuous improvement. Working with limited resources taught me to be creative with the tools available, while feedback helped me identify weaknesses and improve my approach. Most importantly, Fusion taught me to think beyond implementation—to question assumptions, experiment with ideas, analyze failures, and make decisions based on evidence rather than expectations. Engineering is not simply about building something, but about understanding its limitations, validating its performance, and continuously finding ways to make it better.'
    ]
    },
        ],
    history: [{ date: '2026', note: 'Fusion 1.0 built.' }, { date: '2026', note: 'Fusion 2.0: embedding similarity and ESCF matrix.' }, { date: '2026', note: 'First MMLU evaluation.' }] },
 
{
  slug: 'farmers-friend',
  title: "Farmer's Friend",
  kicker: 'Digital tools for farming communities',
  status: 'Student project',
  stack: [
    'Python',
    'FastAPI',
    'Google ADK',
    'FastMCP',
    'Gemini',
    'Ollama',
    'SQLite',
    'WhatsApp Cloud API',
    'HTML/CSS/JS',
  ],
  summary:
    'Kheti Sathi ("Farmer\'s Friend") is a bilingual Nepali and English agentic farming assistant offering source-grounded crop diagnosis, 77-district weather checks, Kalimati market-price lookups, a web chat UI, and scheduled WhatsApp morning alerts.',
  repo: 'https://github.com/NishantKushwaha384/Farmer-s_Friend',
  demo: 'https://nishantkushwaha384.github.io/Farmer-s_Friend/kheti-sathi/frontend/index.html',
  sections: [
    {
      heading: 'Objective',
      body: [
        'Build a practical, bilingual (Nepali and English) farming assistant accessible over both a lightweight web interface and WhatsApp so farmers can check crop symptoms, weather conditions, and market records in one place.',
        'Keep responses grounded in verified CSV datasets, live weather/search APIs, and cached fallbacks, while directing chemical and severe crop-loss decisions to the local agriculture office.',
      ],
    },
    {
      heading: 'Problem',
      body: [
        'Smallholder farmers often lack fast, understandable guidance in Nepali or simple English when diagnosing crop pests and diseases, checking district-level rain risk before spraying or harvesting, or comparing produce prices.',
        'Generic AI chatbots can hallucinate market prices, invent weather numbers, or give unsafe pesticide advice without citing sources or referring farmers to local agricultural experts.',
      ],
    },
    {
      heading: 'Features',
      body: [
        'Multi-agent ADK orchestration with a FastMCP stdio server (kheti_data.py) routing queries to diagnosis, market, and weather specialists.',
        'Crop problem lookup across 858 entries and 33 crops (combining Nepal tomato/potato guidance with India Kisan Call Centre records) and common crop aliases (e.g., paddy, bhindi, eggplant).',
        '24-hour rain probability and average temperature forecasts across all 77 Nepal districts via Open-Meteo, with mock mode and local JSON cache fallback when offline.',
        'Kalimati Market historical price lookup (119 crop records, snapshot through 2025-06-29) with concurrent Gemini and Ollama comparison that hides conflicting price amounts or units, plus Google Search-grounded comparison for local-data gaps.',
        'Safety referral gate appending "Consult agriculture office for chemical options." whenever chemical products, doses, or severe crop-loss terms appear.',
        'Dependency-free responsive web chat UI (with localStorage history, guided quick-help forms, and a WhatsApp product-request link) paired with Meta WhatsApp Cloud API onboarding, SQLite opt-in storage, and APScheduler morning alerts.',
      ],
    },
  ],
  media: [],
},

  { slug: 'mirror', title: 'Mirror', kicker: 'Long-term concept', status: 'Exploration', stack: ['Concept stage'],
    summary: 'An exploration of personal models, memory and identity: could an AI learn from one person’s experiences, thoughts, preferences and decisions to hold a richer representation of them?',
    sections: [
      { heading: 'The idea', body: ['An evolving personal model that learns from an individual over time. It is a question to explore, not a claim of machine consciousness, and nothing is built yet.'] },
      { heading: 'Open questions', body: ['What counts as memory? What would the model get wrong about me? Who owns it?'] },
    ] },
]
