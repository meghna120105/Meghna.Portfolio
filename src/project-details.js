const projectDetails = [
  {
    title: 'StudyPilot — AI Study Planner',
    label: 'FEATURED PROJECT · AI STUDY PLANNER',
    overview: 'A multi-user syllabus planner with three role-based portals. It turns PDF syllabi into timetables using LLM and offline NLP extraction, with secure login and a SQLite database.',
    sections: [
      { title: 'Features', items: ['Three role-based portals for multiple users', 'PDF syllabus ingestion with LLM and offline NLP extraction', 'Secure login and a nine-table SQLite database', 'Spaced repetition and automatic rescheduling of missed tasks', 'PDF, CSV and iCal exports', 'Automated tests'] },
      { title: 'Implementation', body: 'Built with Python and Streamlit, using SQLite for persistent application data. The planner combines LLM assistance with offline NLP extraction.' }
    ],
    tech: ['Python', 'Streamlit', 'SQLite', 'LLMs', 'PDF processing', 'Offline NLP'],
    links: [['Live demo', 'https://studyflowgenai.streamlit.app/']]
  },
  {
    title: 'AI Revenue Recovery Agent',
    label: 'RAZORPAY AI BUILDATHON 2026 · TRACK 03',
    overview: 'A Streamlit dashboard that treats failed-payment recovery as a pipeline. It prioritizes 1,500 synthetic transactions, estimates retry success, recommends an explainable next action and simulates a batch recovery workflow.',
    sections: [
      { title: 'Decision workflow', items: ['Rule-based priority score from 0–100: amount 40%, failure reason 25%, customer segment 15%, history 10%, retry count 10%', '200-tree scikit-learn Random Forest predicts retry success; evaluated with accuracy, precision, recall, F1 and ROC-AUC', 'Decision agent selects one of six actions and gives a plain-language reason'] },
      { title: 'Dashboard and simulator', items: ['Command Center, Transaction Explorer, AI Recovery Center, Recovery Simulator and Analytics', 'Three stages: automated action, personalized message, then human agent', 'Attempt cap, no contact for do-not-retry cases, stop on recovery and recovery funnel', 'CSV audit trail with reproducible seed'] },
      { title: 'Message generation and data', body: 'Messages use Groq, Gemini or OpenAI, with a template fallback when no API key is set. The generated dataset has 1,500 synthetic transactions: 998 successful and 502 failed, across five merchant verticals and ten cities. This project does not call the real Razorpay API.' }
    ],
    tech: ['Python', 'Streamlit', 'scikit-learn', 'Pandas', 'NumPy', 'Plotly', 'Groq / Gemini / OpenAI', 'joblib'],
    links: [['Live demo', 'https://ai-revenue-recovery-agent-wynnm87ivu5qhtd4nezhw4.streamlit.app/'], ['GitHub', 'https://github.com/meghna120105/AI-Revenue-Recovery-Agent']]
  },
  {
    title: 'Maharashtra Fact-Checker',
    label: 'LIVE NEWS · AI VERIFICATION',
    overview: 'A full-stack application for live Maharashtra news and evidence-backed claim checks. News is gathered from Google News and publisher RSS feeds in English, Hindi and Marathi, grouped by city and topic, clustered, refreshed in the background and streamed to the browser with Server-Sent Events.',
    sections: [
      { title: 'Fact-check workflow', items: ['Submit a news URL or paste text; extract three to five checkable claims', 'Search independent coverage while excluding the article’s own site, plus Google Fact Check Tools results', 'Evaluate each claim against gathered evidence; create summaries in English, Hindi and Marathi', 'Show overall verdict, accuracy score, confidence, red flags and source classifications'] },
      { title: 'Evidence safeguards', body: 'Overall verdicts are calculated from per-claim statuses using deterministic scoring. Supported or contradicted claims require cited evidence. “False” requires a fact-checker or at least two independent outlets; otherwise it is downgraded to “misleading”. Missing evidence is not treated as contradiction. User URL fetching is SSRF-protected and AI endpoints are rate-limited.' },
      { title: 'LLM fallback', body: 'The service tries Groq first, then OpenAI, then a local Ollama model (Qwen 2.5).' }
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'TanStack Query', 'Groq', 'Ollama', 'Google Fact Check Tools', 'Cheerio', 'SSE', 'Vitest'],
    links: [['Live demo', 'https://maharashtra-fact-checker.onrender.com/'], ['GitHub', 'https://github.com/meghna120105/Maharashtra-Fact-Checker']]
  },
  {
    title: 'InterviewIQ.AI — AI-Powered Mock Interview Platform',
    label: 'FULL-STACK · AI INTERVIEW',
    overview: 'A client-server mock interview app. Users sign in with Google, set up an interview, answer AI-generated questions against a timer, and receive feedback and a performance report.',
    sections: [
      { title: 'Interview flow', items: ['Google sign-in through Firebase Authentication', 'Resume upload and interview session setup', 'Timed interview with generated questions', 'AI answer evaluation, feedback, reports and interview history', 'Credit management with Razorpay purchases'] },
      { title: 'Implementation', body: 'The frontend uses React, Vite and Redux Toolkit, with separate Setup, Interview and Report components. The Node.js/Express REST backend is organized into routes, controllers, middleware, services and user, interview and payment models. OpenRouter powers question generation and answer evaluation.' }
    ],
    tech: ['React', 'Vite', 'Redux Toolkit', 'Node.js', 'Express', 'REST APIs', 'OpenRouter', 'Firebase Auth', 'Razorpay'],
    links: [['Live demo', 'https://interview-iq-n1iy.onrender.com/'], ['GitHub', 'https://github.com/meghna120105/3.interviewIQ#-ai-powered-mock-interview-platform']]
  },
  {
    title: 'Aarogya AI',
    label: 'HEALTH INFORMATION · FASTAPI',
    overview: 'A local health-information assistant built with FastAPI and OpenRouter. It answers general health questions using fact sheets, explains text-based PDF reports, and includes local account sign-in.',
    sections: [
      { title: 'Features', items: ['Answers general health questions using fact sheets', 'Explains text-based PDF reports', 'Includes local account sign-in', 'Provides source links and medical disclaimers'] },
      { title: 'Privacy and scope', body: 'The assistant does not diagnose or save chats or reports. It provides general health information, not a medical diagnosis.' }
    ],
    tech: ['Python', 'FastAPI', 'OpenRouter', 'PDF reports'],
    note: 'General health information only · not a diagnosis.',
    links: [['GitHub', 'https://github.com/meghna120105/AI-Health-Assistant']]
  }
];

const escapeHtml = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const sectionMarkup = section => `<section class="detail-section"><h3>${escapeHtml(section.title)}</h3>${section.items ? `<ul class="project-detail-list">${section.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : `<p>${escapeHtml(section.body)}</p>`}</section>`;

// The original StudyPilot-only dialog is replaced with one reusable dialog for all cards.
document.querySelector('#study-details')?.remove();
const cards = [...document.querySelectorAll('.project-card')];
const dialog = document.createElement('dialog');
dialog.className = 'study-dialog';
dialog.id = 'project-details';
dialog.setAttribute('aria-labelledby', 'project-details-title');
dialog.innerHTML = '<div class="study-dialog-scroll"></div>';
document.body.append(dialog);

cards.forEach((card, index) => {
  const links = card.querySelector('.project-links');
  if (!links) return;
  links.querySelector('[data-open-study]')?.remove();
  const button = document.createElement('button');
  button.className = 'detail-button';
  button.type = 'button';
  button.textContent = 'View project details ↗';
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    const detail = projectDetails[index];
    if (!detail) return;
    dialog.querySelector('.study-dialog-scroll').innerHTML = `
      <header class="study-dialog-head"><div><span class="entry-type">${escapeHtml(detail.label)}</span><h2 id="project-details-title">${escapeHtml(detail.title)}</h2></div><button class="detail-close" type="button" aria-label="Close project details">×</button></header>
      ${detail.note ? `<div class="source-note">${escapeHtml(detail.note)}</div>` : ''}
      <section class="detail-section"><h3>Overview</h3><p>${escapeHtml(detail.overview)}</p></section>
      ${detail.sections.map(sectionMarkup).join('')}
      <section class="detail-section"><h3>Technology</h3><div class="project-tags">${detail.tech.map(tag => `<span>${escapeHtml(tag)}</span>`).join('')}</div></section>
      ${detail.links?.length ? `<section class="detail-section"><h3>Project links</h3><div class="detail-links">${detail.links.map(([label, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${escapeHtml(label)} ↗</a>`).join('')}</div></section>` : ''}`;
    dialog.querySelector('.detail-close').addEventListener('click', () => dialog.close());
    dialog.showModal();
  });
  links.append(button);
});

dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
