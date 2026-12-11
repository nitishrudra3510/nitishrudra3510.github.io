const projects = {
  smartsupport: {
    number:'02 — 05', eyebrow:'FULL-STACK · AI-ASSISTED SUPPORT · RAG', title:'SmartSupport AI', mark:'S+', caption:'SUPPORT / KNOWLEDGE / AI', focus:'Support workflows + RAG', approach:'React · FastAPI · PostgreSQL', status:'Under development',
    summary:'A customer-support and developer-assistance platform combining ticket workflows with AI-assisted classification, summaries, suggested replies, and documentation-grounded retrieval.',
    overview:'SmartSupport AI is designed to bring support workflows and knowledge assistance into one product. Its public README describes ticket management, role-based access, AI-assisted ticket workflows, and a retrieval-augmented assistant that references source documentation. The repository currently marks the project as under development.',
    problem:'Support teams need a consistent way to track incoming issues and find relevant documentation while helping customers and developers troubleshoot problems. The product explores a workflow where ticket context and knowledge retrieval can support faster, more consistent responses.',
    features:['Ticket workflow for creating, assigning, prioritizing, tracking, and resolving support requests','Role-based access for customers, support agents, and administrators','LLM-assisted ticket classification, conversation summaries, and suggested replies','RAG-based FAQ and documentation retrieval with source references','Developer troubleshooting assistance grounded in documentation'],
    implementation:'The repository README lists React, Vite, TypeScript, Python/FastAPI, PostgreSQL with pgvector, LLM/RAG, Docker, GitHub Actions, and Coolify. Redis and rate limiting are not listed in the current README, so they are not presented as confirmed features here.',
    evidence:'The repository states that development is ongoing and that features, setup instructions, screenshots, and deployment details may change. No production deployment or performance metrics are claimed. A useful next step is to document a repeatable local setup and add automated tests for core ticket and retrieval workflows.',
    tags:['React','Vite','TypeScript','FastAPI','PostgreSQL','pgvector','RAG','Docker','GitHub Actions','Coolify'], repo:'https://github.com/nitishrudra3510/smartsupport-ai'
  },
  resume: {
    number:'01 — 05', eyebrow:'FULL-STACK · GENERATIVE AI', title:'AI Resume Builder', mark:'CV', caption:'RESUME / CONTENT STUDIO', focus:'Resume creation workflow', approach:'React · Node.js · MongoDB', status:'Repository-led review',
    summary:'A resume creation application exploring a guided interface for writing and organizing professional content, with AI-assisted summaries and bullet points.',
    overview:'AI Resume Builder focuses on making resume drafting more structured. The project combines a React interface with a Node.js and Express backend and uses the Gemini API for AI-assisted writing workflows.',
    problem:'Writing and refining resume content can be repetitive. A guided tool can help users organize their experience and draft clearer wording while leaving the final review and factual accuracy with the user.',
    features:['React-based user interface for resume content','Node.js and Express backend integration','MongoDB listed as the persistence layer','Gemini API integration for AI-assisted writing'],
    implementation:'The stated stack includes React, Node.js, Express, MongoDB, and Google Gemini API. Review the current source and README to confirm the exact authentication, validation, and persistence behavior before describing those details as implemented.',
    evidence:'The repository is the source of truth for current features. Useful improvements to consider include end-to-end tests, validation for incomplete inputs, and clear controls for reviewing AI-generated suggestions before using them.',
    tags:['React','Node.js','Express','MongoDB','Gemini API'], repo:'https://github.com/nitishrudra3510/Ai-Resume-Builder'
  },
  sql: {
    number:'03 — 05', eyebrow:'FULL-STACK · DEVELOPER TOOL', title:'CipherSQLStudio', mark:'SQL', caption:'QUERY / LEARN / ITERATE', focus:'Interactive SQL learning', approach:'React · Node.js · SQL', status:'Repository-led review',
    summary:'An interactive SQL learning platform concept built around query practice, execution feedback, and AI-assisted explanations where implemented.',
    overview:'CipherSQLStudio is designed around learning by doing: practice query logic, inspect results, and build understanding through feedback. The project emphasizes a hands-on learning experience rather than a static SQL reference.',
    problem:'SQL concepts become easier to internalize when learners can try queries and see how changes affect results. The challenge is pairing an approachable learning interface with safe and predictable query handling.',
    features:['Interactive learning experience built around query practice','Frontend and backend organization for a web application','Query execution and result presentation as described for the project','AI-assisted hints where supported by the current implementation'],
    implementation:'The project materials describe React, Node.js, PostgreSQL, MongoDB, and the OpenAI API. Query execution should use strict input validation, least-privilege database access, and suitable timeouts. Verify current repository code before making security or feature guarantees.',
    evidence:'Confirm supported SQL operations and the current setup steps in the repository. Potential next steps include isolated query execution, repeatable test fixtures, query timeouts, and clear explanations for invalid queries.',
    tags:['React','Node.js','PostgreSQL','MongoDB','OpenAI API'], repo:'https://github.com/nitishrudra3510/CipherSQLStudio-Interactive-SQL-Learning-Platform'
  },
  grocery: {
    number:'04 — 05', eyebrow:'SOFTWARE DEVELOPMENT · DATABASES', title:'Grocery Inventory & Orders', mark:'INV', caption:'STOCK / ORDERS / DATA', focus:'Inventory + order workflows', approach:'Python · Flask · MySQL', status:'Repository-led review',
    summary:'A Flask-based inventory and order management application focused on product records, validation, price calculations, and database-backed workflows.',
    overview:'This project explores common operational workflows: maintaining a product catalog, validating input, and managing order-related information through a web interface backed by a relational database.',
    problem:'Inventory and order workflows depend on consistent product data, valid quantities, correct totals, and traceable records. A database-backed application helps structure these tasks in one place.',
    features:['Product create, read, update, and delete workflows','Form and input validation','MySQL-backed data persistence','Order processing and price calculations as described for the project'],
    implementation:'The stated stack includes Python, Flask, MySQL, JavaScript, and Bootstrap. Confirm exact transaction handling, tests, and setup instructions against the current repository before presenting them as implemented guarantees.',
    evidence:'Useful next steps include integration tests for invalid quantities, boundary cases around order totals, and clear database setup instructions. The repository should be used to verify current functionality.',
    tags:['Python','Flask','MySQL','JavaScript','Bootstrap'], repo:'https://github.com/nitishrudra3510/Grocery_Full_stack_web_app'
  },
  fraud: {
    number:'05 — 05', eyebrow:'AI/ML ENGINEERING · MULTI-AGENT SYSTEM', title:'Multi-Agent Fraud Detection', mark:'AI', caption:'SIGNALS / RISK / REVIEW', focus:'Risk analysis concept', approach:'Python · ML · Streamlit', status:'Repository not confirmed',
    summary:'An AI/ML project concept described in the resume that explores behavioral signals, anomaly detection, risk scoring, and an audit-oriented dashboard.',
    overview:'Fraud Shield explores how multiple signals and model-based analysis can support risk review. This case study is intentionally conservative because a direct public repository for this specific project has not been confirmed.',
    problem:'A single indicator may not capture the full context of a suspicious event. Combining signals can help organize risk review, but model outputs require validation and should not be treated as definitive decisions without evidence.',
    features:['Behavioral feature processing as described in project materials','Anomaly detection and risk scoring concepts','Model evaluation and inference constraints','Dashboard-oriented review workflow described in the resume'],
    implementation:'The resume mentions Python, PyTorch, TensorFlow, scikit-learn, ONNX, TensorFlow Lite, and Streamlit. These details should be checked against the actual implementation before publication; this page does not claim verified production behavior.',
    evidence:'The current card links to the GitHub profile rather than a confirmed project repository. Replace it with the direct repository when available. Do not treat prototype results as production performance or claim metrics that have not been documented.',
    tags:['Python','PyTorch','TensorFlow','scikit-learn','ONNX','TensorFlow Lite','Streamlit'], repo:'https://github.com/nitishrudra3510'
  }
};
const params = new URLSearchParams(location.search);
const key = params.get('project') || 'smartsupport';
const project = projects[key] || projects.smartsupport;
const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
set('caseEyebrow', project.eyebrow); set('caseNumber', project.number); set('caseTitle', project.title); set('caseSummary', project.summary); set('caseVisualMark', project.mark); set('visualCaption', project.caption); set('caseFocus', project.focus); set('caseApproach', project.approach); set('caseStatus', project.status); set('caseOverview', project.overview); set('caseProblem', project.problem); set('caseImplementation', project.implementation); set('caseEvidence', project.evidence); set('stackCount', `${String(project.tags.length).padStart(2,'0')} ITEMS`);
document.title = `${project.title} — Case Study | Nitish Kumar`;
document.querySelector('meta[name="description"]')?.setAttribute('content', project.summary);
for (const id of ['caseRepo','caseRepoBottom']) document.getElementById(id).href = project.repo;
const tags = document.getElementById('caseTags'); const stack = document.getElementById('caseStack');
project.tags.forEach(tag => { const a=document.createElement('span'); a.textContent=tag; tags.appendChild(a); const b=document.createElement('span'); b.textContent=tag; stack.appendChild(b); });
const features = document.getElementById('caseFeatures');
project.features.forEach((feature,index)=>{ const item=document.createElement('article'); item.className='case-feature'; const num=document.createElement('span'); num.textContent=String(index+1).padStart(2,'0'); const text=document.createElement('p'); text.textContent=feature; item.append(num,text); features.appendChild(item); });
const visual=document.getElementById('caseVisual'); visual.dataset.project=key;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(matchMedia('(pointer:fine)').matches && !reduce) visual.addEventListener('pointermove',e=>{const r=visual.getBoundingClientRect();visual.style.setProperty('--mx',`${(e.clientX-r.left)/r.width*100}%`);visual.style.setProperty('--my',`${(e.clientY-r.top)/r.height*100}%`);const rx=((e.clientY-r.top)/r.height-.5)*-7;const ry=((e.clientX-r.left)/r.width-.5)*9;visual.style.setProperty('--rx',`${rx}deg`);visual.style.setProperty('--ry',`${ry}deg`);});
const progress=document.getElementById('scrollProgress'); const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${max>0?scrollY/max*100:0}%`;}; addEventListener('scroll',updateProgress,{passive:true});updateProgress();
