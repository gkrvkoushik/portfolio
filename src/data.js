const gh = 'https://github.com/gkrvkoushik/';

export const resume = {
  url: '/G.K.R.V.KOUSHIK-Amazon.pdf',
  filename: 'Kodanda_Rama_Venkata_Koushik_Ganjam_Resume.pdf'
};

export const roles = [
  'Software Developer.',
  'AI Application Builder.',
  'FDE Enthusiast.'
];

export const focusAreas = [
  {
    title: 'AI Applications',
    summary: 'Designing multi-agent workflows, RAG pipelines, and LLM-powered tools that solve real user problems reliably.'
  },
  {
    title: 'Full-Stack Development',
    summary: 'Building end-to-end systems with Java, Spring Boot, Python, FastAPI, PostgreSQL, and intuitive React interfaces.'
  },
  {
    title: 'Forward Deployed Engineering (FDE)',
    summary: 'Bridging engineering and real-world business challenges by rapidly building, deploying, and adapting technology in the field.'
  }
];

export const techStack = [
  { name: 'Java', project: 'HireSense', detail: 'Built the backend REST services and JWT role-based authentication in Java.' },
  { name: 'Python', project: 'VidyaGuide AI (VidyaMitra)', detail: 'Implemented the 7-agent LangGraph pipeline and document processing in Python.' },
  { name: 'Spring Boot', project: 'HireSense', detail: 'Handled 122.93 req/s at 134 ms with 0% errors under a 20-user load test.' },
  { name: 'FastAPI', project: 'VidyaGuide AI (VidyaMitra)', detail: 'Served async APIs for resume parsing, ATS scoring, and mock interviews.' },
  { name: 'React', project: 'VidyaGuide AI (VidyaMitra)', detail: 'Created responsive, interactive frontends for both VidyaGuide AI and HireSense.' },
  { name: 'PostgreSQL', project: 'HireSense', detail: 'Enforced data integrity and prevented duplicate candidate applications at the DB layer.' },
  { name: 'LangGraph', project: 'VidyaGuide AI (VidyaMitra)', detail: 'Orchestrated seven specialized agents for skill-gap analysis and adaptive roadmaps.' },
  { name: 'LLMs', project: 'ChatPDF', detail: 'Applied Qwen2.5 for multi-PDF RAG in ChatPDF and Gemini for issue classification in Jana Setu.' }
];

export const projects = [
  {
    name: 'VidyaGuide AI (VidyaMitra)',
    image: '/vidyaguide.jpg',
    hook: '“I want that job. What do I learn first?”',
    text: 'Upload a resume and seven LangGraph agents work out the gaps, plan the learning and then quiz and interview you.',
    tags: ['LangGraph', 'FastAPI', 'React', 'Groq'],
    demo: 'https://my-project-fade8.web.app/',
    steps: [
      ['Parse', 'Your resume becomes structured data.'],
      ['Score', 'It is checked the way an applicant tracking system reads it.'],
      ['Gaps', 'Your skills are compared with the target role.'],
      ['Roadmap', 'You get a learning plan that adapts.'],
      ['Test', 'Fifteen questions, then a mock interview.']
    ]
  },
  {
    name: 'HireSense',
    image: '/hiresense.png',
    hook: 'One candidate, one application, no duplicates.',
    text: 'A hiring platform for recruiters and candidates. Under a 20-user load test it served 122.93 requests a second at 134 ms with 0% errors.',
    tags: ['Spring Boot', 'React', 'PostgreSQL', 'Redis'],
    code: gh + 'HireSense',
    steps: [
      ['Sign in', 'JWT separates recruiters from candidates.'],
      ['Apply', 'The database itself rejects a second application.'],
      ['Decide', 'Recruiters accept or reject, with email updates.'],
      ['Cache', 'Redis cuts repeated queries.']
    ]
  },
  {
    name: 'ChatPDF',
    image: '/chatpdf.jpeg',
    hook: 'Ask your PDFs instead of scrolling them.',
    text: 'Chat across several documents, and follow-up questions still make sense.',
    tags: ['LangChain', 'FAISS', 'Streamlit', 'Qwen'],
    code: gh + 'ChatPDF',
    steps: [
      ['Chunk', 'Text is cut into 1,000-character pieces.'],
      ['Embed', 'Pieces go into a FAISS index on CPU.'],
      ['Retrieve', 'Chat history helps find the right pieces.'],
      ['Answer', 'Qwen2.5 answers from what was found.']
    ]
  },
  {
    name: 'Jana Setu',
    image: '/janasethu.jpeg',
    hook: 'A pothole report should not vanish into a form.',
    text: 'A civic complaint system with automated issue classification and live status tracking. I worked on the backend and LLM integration.',
    tags: ['Node.js', 'Redis', 'Gemini', 'Socket.IO'],
    code: gh + 'Jana-Sethu',
    steps: [
      ['Report', 'Designed so the mobile app sends the complaint.'],
      ['Queue', 'The API saves it and queues a job in Redis.'],
      ['Classify', 'A Python worker asks Gemini what kind of issue it is.'],
      ['Notify', 'Socket.IO pushes the new status live.']
    ]
  }
];
