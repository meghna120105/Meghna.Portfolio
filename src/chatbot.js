const portfolioFaq = [
  {
    question: 'Who is Meghna Mishra?',
    intent: 'about',
    answer: `Meghna Mishra is a final-year B.Tech. student in Artificial Intelligence and Analytics at MIT Art, Design and Technology University. She has hands-on experience building LLM applications, AI agents and data-driven apps, and is seeking AI/ML, Data Science and Data Analytics roles. <a href="#about">Read more about Meghna →</a>`
  },
  {
    question: 'What projects has she built?',
    intent: 'projects',
    answer: `<ul><li><b>StudyPilot — AI Study Planner:</b> multi-user PDF syllabus planner with three role-based portals, LLM and offline NLP extraction, secure login, a nine-table SQLite database, spaced repetition, auto-rescheduling, PDF/CSV/iCal exports and automated tests. Stack: Python, Streamlit, SQLite and LLMs.</li><li><b>Maharashtra Fact-Checker:</b> full-stack live Maharashtra news and claim verification in English, Hindi and Marathi. It handles 1,000+ stories per refresh, extracts 3–5 claims, searches independent sources and scores claims as Supported, Partial, Contradicted or Unverified with linked evidence. It also streams updates and creates multilingual summaries. <a href="https://maharashtra-fact-checker.onrender.com/" target="_blank" rel="noreferrer">Live demo</a> · <a href="https://github.com/meghna120105/Maharashtra-Fact-Checker" target="_blank" rel="noreferrer">GitHub</a>.</li><li><b>AI Revenue Recovery Agent:</b> Razorpay Buildathon Track 3 project for analyzing failed payments, recommending recovery actions and simulating recovery workflows. Its dataset is synthetic and it does not use the real Razorpay API. <a href="https://ai-revenue-recovery-agent-wynnm87ivu5qhtd4nezhw4.streamlit.app/" target="_blank" rel="noreferrer">Live demo</a> · <a href="https://github.com/meghna120105/AI-Revenue-Recovery-Agent" target="_blank" rel="noreferrer">GitHub</a>.</li><li><b>InterviewIQ.AI — AI Mock Interview Platform:</b> full-stack interview practice with Google sign-in, resume setup, timed AI questions, answer feedback, reports, history and Razorpay credits. <a href="https://interview-iq-n1iy.onrender.com/" target="_blank" rel="noreferrer">Live demo</a> · <a href="https://github.com/meghna120105/3.interviewIQ#-ai-powered-mock-interview-platform" target="_blank" rel="noreferrer">GitHub</a>.</li><li><b>Aarogya AI:</b> local health-information assistant built with FastAPI and OpenRouter. It answers general health questions using fact sheets, explains text-based PDF reports and offers local account sign-in. It provides source links and medical disclaimers, does not diagnose, and does not save chats or reports. <a href="https://github.com/meghna120105/AI-Health-Assistant" target="_blank" rel="noreferrer">GitHub</a>.</li></ul><a href="#projects">See the portfolio projects →</a>`
  },
  {
    question: 'What is her technical skill set?',
    intent: 'skills',
    answer: `<b>Languages:</b> Python, SQL, Java and TypeScript.<br><b>Data:</b> Pandas, NumPy, statistics, EDA, data cleaning, data visualization, Power BI and Excel.<br><b>AI &amp; ML:</b> machine learning, scikit-learn, NLP, deep learning, Generative AI, LLMs, RAG and AI agents.<br><b>Frameworks:</b> React, Express, FastAPI, Streamlit, LangGraph and REST APIs.<br><b>Tools:</b> PostgreSQL, MySQL, SQLite, Git, GitHub, AWS SageMaker and Jupyter Notebook. <a href="#tech-stack">Explore the tech stack →</a>`
  },
  {
    question: 'What internship and experience does she have?',
    intent: 'experience',
    answer: `<b>Media Vidya Pvt. Ltd. — AI Intern (Jul 2025–Jul 2026):</b> contributed to an AI news fact-checking system using ML and NLP, processing 1,000+ live stories per refresh; worked on data processing, information extraction and multilingual summarization.<br><b>AICTE — AWS Academy Virtual Intern (Sep 2024–Oct 2024):</b> completed hands-on cloud and machine-learning training covering AWS and ML concepts. <a href="#experience">See experience and education →</a>`
  },
  {
    question: 'What can Meghna contribute to a team?',
    intent: 'contribution',
    answer: `Meghna brings an interest in AI, data-driven problem-solving, research, technology exploration and application development. Her projects and learning include AI-assisted applications, NLP, data analysis, planning workflows and software development. She is interested in contributing through analytical thinking, experimentation, learning new technologies, building AI-driven solutions and collaborating on real-world challenges. This reflects her stated interests and project experience, not a claim of senior-level expertise. <a href="#projects">Explore her projects →</a>`
  },
  {
    question: 'How can I contact Meghna?',
    intent: 'contact',
    answer: `Email: <a href="mailto:meghnamishra885@gmail.com">meghnamishra885@gmail.com</a><br>GitHub: <a href="https://github.com/meghna120105" target="_blank" rel="noreferrer">github.com/meghna120105</a><br>Phone: <a href="tel:+918269460800">+91 82694 60800</a><br>LinkedIn: <a href="https://linkedin.com/in/meghnamishra12" target="_blank" rel="noreferrer">linkedin.com/in/meghnamishra12</a>. <a href="#contact">Go to the contact section →</a>`
  }
];

const projectAnswers = [
  [/study\s*pilot/i, portfolioFaq[1].answer],
  [/maharashtra|fact\s*check/i, `Maharashtra Fact-Checker is a full-stack platform for live Maharashtra news and evidence-backed claim checks. It groups English, Hindi and Marathi news by city/topic, clusters similar stories and pushes background feed updates to the browser over Server-Sent Events. Submit a URL or paste text to extract 3–5 claims; the backend searches independent outlets (excluding the article's own site) and Google Fact Check Tools, then evaluates claims against the gathered evidence. Verdicts come from deterministic scoring of claim statuses: supported/contradicted requires cited evidence; false requires a fact-checker or 2+ independent outlets, otherwise it is downgraded to misleading. Missing evidence is never treated as contradiction. It also provides red-flag/source classification and English, Hindi and Marathi summaries. Stack: React, TypeScript, Vite, Tailwind, Node.js, Express, TanStack Query, Groq with OpenAI/Ollama fallback, Google Fact Check Tools API, Cheerio, SSE and Vitest. URL fetching is SSRF-protected and AI endpoints are rate-limited. <a href="https://maharashtra-fact-checker.onrender.com/" target="_blank" rel="noreferrer">Open the live demo →</a> · <a href="https://github.com/meghna120105/Maharashtra-Fact-Checker" target="_blank" rel="noreferrer">View the GitHub repository</a>`],
  [/vidya\s*setu/i, `Vidya-Setu is described in the project brief as an AI tutor concept for guided explanations and contextual learning. The brief mentions Generative AI and LLMs; implementation details were not available to verify.`],
  [/revenue\s*recovery|razorpay.*buildathon/i, `AI Revenue Recovery Agent was built for Razorpay AI Buildathon 2026, Track 03. It uses a weighted 0–100 rules score (amount 40%, failure reason 25%, customer segment 15%, history 10%, retry count 10%) to prioritize failed payments, then a 200-tree scikit-learn Random Forest predicts retry success. A decision agent selects one explainable action from six options. The five-page Streamlit dashboard includes transaction exploration, analytics and a recovery simulator that escalates through automated, personalized-message and human-agent stages, caps attempts, avoids contact for do-not-retry cases and stops on recovery. It exports a reproducible CSV audit trail. LLM messages can use Groq, Gemini or OpenAI, with template fallback. The dataset contains 1,500 synthetic transactions (998 successful, 502 failed); no real Razorpay API is used. Tech: Python, Streamlit, scikit-learn, Pandas, NumPy, Plotly and joblib. <a href="https://ai-revenue-recovery-agent-wynnm87ivu5qhtd4nezhw4.streamlit.app/" target="_blank" rel="noreferrer">Open the live demo →</a> · <a href="https://github.com/meghna120105/AI-Revenue-Recovery-Agent" target="_blank" rel="noreferrer">View the GitHub repository</a>`],
  [/news|summari[sz]|automated.*fact/i, `During her Media Vidya internship, Meghna contributed to an AI news fact-checking system processing 1,000+ live stories per refresh, with multilingual summarization.`],
  [/interviewiq|mock\s*interview|interview platform/i, `InterviewIQ.AI is a full-stack interview practice app. It supports Google sign-in through Firebase, resume upload and session setup, timed AI-generated questions, AI-based answer feedback, reports and interview history, plus credit purchases through Razorpay. The React/Vite frontend uses Redux Toolkit; the Node.js/Express REST backend uses OpenRouter for LLM features. <a href="https://interview-iq-n1iy.onrender.com/" target="_blank" rel="noreferrer">Open the live demo →</a> · <a href="https://github.com/meghna120105/3.interviewIQ#-ai-powered-mock-interview-platform" target="_blank" rel="noreferrer">View the GitHub repository</a>`],
  [/health|aarogya/i, `Aarogya AI is a local health-information assistant built with FastAPI and OpenRouter. It answers general questions using fact sheets, explains text-based PDF reports, and includes local account sign-in. It provides source links and medical disclaimers, but does not diagnose or save chats or reports. <a href="https://github.com/meghna120105/AI-Health-Assistant" target="_blank" rel="noreferrer">GitHub</a>.`]
];

document.body.insertAdjacentHTML('beforeend', `<button class="chat-launcher" type="button" aria-label="Open Meghna's portfolio assistant" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.2A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/></svg><span class="chat-launcher-label">Ask my assistant</span><span class="chat-launcher-ping"></span></button>
<section class="chat-panel" aria-label="Meghna's Portfolio Assistant" aria-hidden="true"><header class="chat-header"><span class="chat-avatar" aria-hidden="true">M<span>.</span></span><div class="chat-heading"><b>Meghna's Portfolio Assistant</b><small><i></i> Ask me anything about Meghna.</small></div><button class="chat-close" type="button" aria-label="Close chat">×</button></header><div class="chat-messages" role="log" aria-live="polite" aria-relevant="additions text"></div><form class="chat-form"><label class="sr-only" for="portfolio-chat-input">Type a question</label><input id="portfolio-chat-input" type="text" maxlength="500" autocomplete="off" placeholder="Ask about projects, skills…"><button type="submit" aria-label="Send message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 3-7.2 18-3.9-7.9L2 9.2 21 3Z"/><path d="M10 13 21 3"/></svg></button></form><div class="chat-footnote">Portfolio FAQ · Rule-based answers, no AI model</div></section>`);

const launcher = document.querySelector('.chat-launcher');
const panel = document.querySelector('.chat-panel');
const messages = document.querySelector('.chat-messages');
const form = document.querySelector('.chat-form');
const input = document.querySelector('#portfolio-chat-input');
let openedOnce = false;
let lastIntent = null;
let lastProjectAnswer = null;
let previousFocus = null;

function scrollLatest() { messages.scrollTop = messages.scrollHeight; }
function addBubble(text, role, html = false) {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${role}`;
  if (html) bubble.innerHTML = text;
  else bubble.textContent = text;
  messages.append(bubble);
  scrollLatest();
  return bubble;
}
function addWelcome() {
  addBubble(`Hi! 👋 I'm Meghna's portfolio assistant. Curious about her background, projects, skills or experience? Ask me anything or choose a question below.`, 'assistant');
  const suggestions = document.createElement('div');
  suggestions.className = 'chat-suggestions';
  suggestions.setAttribute('aria-label', 'Suggested questions');
  portfolioFaq.forEach(item => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chat-suggestion';
    button.textContent = item.question;
    button.addEventListener('click', () => ask(item.question, item));
    suggestions.append(button);
  });
  messages.append(suggestions);
  scrollLatest();
}
function answerIntent(text) {
  const project = projectAnswers.find(([pattern]) => pattern.test(text));
  if (project) {
    lastIntent = 'project-detail';
    if (/study\s*pilot/i.test(text)) {
      lastProjectAnswer = `StudyPilot is a multi-user syllabus planner with three role-based portals. It converts PDF syllabi into timetables using LLM and offline NLP extraction, with secure login, a nine-table SQLite database, spaced repetition, automatic rescheduling of missed tasks, PDF/CSV/iCal exports and automated tests. Tech: Python, Streamlit, SQLite, LLMs, PDF processing and offline NLP. <a href="#projects">View the featured project →</a>`;
      return lastProjectAnswer;
    }
    lastProjectAnswer = `${project[1]} <a href="#projects">See the portfolio projects →</a>`;
    return lastProjectAnswer;
  }
  if (lastIntent === 'project-detail' && lastProjectAnswer && /\b(more|elaborate|tell me more|technology|technologies|tech|stack|feature|features|workflow|architecture|it|that|this)\b/i.test(text)) return lastProjectAnswer;
  if (/\b(more|elaborate|tell me more|what about that|explain that)\b/i.test(text) && lastIntent) {
    if (lastIntent === 'project-detail' && lastProjectAnswer) return lastProjectAnswer;
    return portfolioFaq.find(item => item.intent === lastIntent)?.answer || portfolioFaq[1].answer;
  }
  if (/\b(contribut|team|strength|bring|hire|value)\b/i.test(text)) return portfolioFaq[4].answer;
  if (/\b(contact|email|linkedin|github|reach|connect)\b/i.test(text)) return portfolioFaq[5].answer;
  if (/\b(experience|intern|vitrina|media vidya|aict(e|i)|aws academy)\b/i.test(text)) return portfolioFaq[3].answer;
  if (/\b(skill|skills|technology|technologies|tech stack|programming|language|tools|know)\b/i.test(text)) return portfolioFaq[2].answer;
  if (/\b(project|projects|built|portfolio work)\b/i.test(text)) return portfolioFaq[1].answer;
  if (/\b(who|about|background|education|student|meghna)\b/i.test(text)) return portfolioFaq[0].answer;
  return `I don't have that information in Meghna's portfolio yet, but you can contact her directly using the <a href="#contact">contact section</a>.`;
}
function ask(text, faq = null) {
  if (!text.trim()) return;
  const suggestions = messages.querySelector('.chat-suggestions');
  if (suggestions) suggestions.remove();
  addBubble(text, 'visitor');
  const typing = document.createElement('div');
  typing.className = 'chat-bubble assistant chat-typing';
  typing.setAttribute('aria-label', 'Assistant is typing');
  typing.innerHTML = '<span></span><span></span><span></span>';
  messages.append(typing);
  scrollLatest();
  const answer = faq?.answer || answerIntent(text);
  if (faq) { lastIntent = faq.intent; lastProjectAnswer = null; }
  window.setTimeout(() => {
    typing.remove();
    addBubble(answer, 'assistant', true);
  }, 520);
}
function setOpen(open) {
  panel.classList.toggle('is-open', open);
  panel.setAttribute('aria-hidden', String(!open));
  launcher.setAttribute('aria-expanded', String(open));
  if (open) {
    previousFocus = document.activeElement;
    if (!openedOnce) { addWelcome(); openedOnce = true; }
    window.setTimeout(() => input.focus(), 180);
  } else if (previousFocus instanceof HTMLElement) previousFocus.focus();
}
launcher.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
document.querySelector('[data-open-chat]')?.addEventListener('click', () => setOpen(true));
panel.querySelector('.chat-close').addEventListener('click', () => setOpen(false));
form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  ask(text);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false);
});
