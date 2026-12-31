const projects = {
  "tickets": {
    "number": "01 — 05",
    "eyebrow": "FULL-STACK · LIVE PROJECT",
    "title": "Event Ticket Booking",
    "mark": "QR",
    "caption": "EVENTS / SEATS / TICKETS",
    "focus": "Safe seat booking",
    "approach": "React · Node.js · PostgreSQL",
    "status": "Live demo",
    "summary": "A web app for finding events, booking seats, and cancelling tickets, with a separate admin area.",
    "overview": "Visitors can search events by name, venue, category, date, and price. Signed-in users book seats, see their bookings, and cancel them. Admins create events, add seats, and review refunds.",
    "problem": "When many people want the last seat, a simple booking app can sell it twice. It must also give the seat back if someone never finishes paying.",
    "features": [
      "Search by name, venue, category, date range, and price",
      "Bookings and cancellations run in database transactions, which prevents overselling",
      "Unpaid seats are released after 15 minutes",
      "Every seat gets its own QR ticket that works once",
      "Separate user and admin access with JWT sign-in"
    ],
    "implementation": "The React and TypeScript front end talks to an Express API. Prisma manages the PostgreSQL database. The server works out each price itself and never trusts a price sent by the browser.",
    "evidence": "The app is deployed on Render, and its test report records over 240 passing backend tests. Razorpay payments and real email delivery still need to be tested with live test accounts, so those come next.",
    "tags": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Jest",
      "Tailwind CSS"
    ],
    "repo": "https://github.com/nitishrudra3510/event-ticket-booking-system",
    "demo": "https://event-ticket-booking-frontend-0ikl.onrender.com/"
  },
  "atlas": {
    "number": "02 — 05",
    "eyebrow": "FULL-STACK · DATA PLATFORM",
    "title": "Project Atlas",
    "mark": "ATL",
    "caption": "COMPANIES / SOURCES / EVIDENCE",
    "focus": "Company research",
    "approach": "React · Express · PostgreSQL",
    "status": "Live demo",
    "summary": "A searchable directory of researched companies that shows where each piece of information came from.",
    "overview": "People can search, filter, and sort companies, browse by industry, and open a profile with facts, locations, and sources. Admins edit records, review sources, and import new companies.",
    "problem": "Company research often ends up in scattered spreadsheets. It becomes hard to find a company, avoid duplicates, or check where a fact came from.",
    "features": [
      "Search with combined filters, sorting, and paging",
      "Company profiles with sources and verification status",
      "Industry pages with company counts",
      "Import from CSV, XLSX, and JSON with a preview",
      "Duplicate checks before anything is saved"
    ],
    "implementation": "A React and TypeScript app uses a typed Express API. PostgreSQL holds all of the live data, and Zod is part of the backend toolkit for checking input.",
    "evidence": "The repository includes backend and frontend tests, a Playwright test setup, and an API guide. The live demo holds 1,001 companies.",
    "tags": [
      "React",
      "TypeScript",
      "Vite",
      "Express",
      "PostgreSQL",
      "Zod",
      "Vitest",
      "Playwright"
    ],
    "repo": "https://github.com/nitishrudra3510/project-atlas",
    "demo": "https://project-atlas-frontend-sand.vercel.app/companies"
  },
  "sql": {
    "number": "03 — 05",
    "eyebrow": "FULL-STACK · DEVELOPER TOOL",
    "title": "CipherSQLStudio",
    "mark": "SQL",
    "caption": "QUERY / LEARN / ITERATE",
    "focus": "Learning SQL by doing",
    "approach": "React · Node.js · PostgreSQL",
    "status": "Runs locally",
    "summary": "A place to practise SQL, see results straight away, and get hints without being given the answer.",
    "overview": "Learners choose an assignment, write a query, and see the result. If they are stuck, they can ask for a hint that points them in the right direction.",
    "problem": "SQL is easier to learn by running real queries. But letting people run their own queries on a database is risky unless it is controlled.",
    "features": [
      "Assignments with different difficulty levels",
      "Only SELECT queries are accepted",
      "Sample tables are set up for each assignment",
      "Hints from the OpenAI API that avoid giving the full answer"
    ],
    "implementation": "The Express backend is split into routes, controllers, and services. PostgreSQL runs the practice queries, and MongoDB stores the assignments.",
    "evidence": "The repository includes setup guides for running it locally. Automated tests and a time limit on slow queries are the next improvements.",
    "tags": [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "OpenAI API"
    ],
    "repo": "https://github.com/nitishrudra3510/CipherSQLStudio-Interactive-SQL-Learning-Platform"
  },
  "resume": {
    "number": "04 — 05",
    "eyebrow": "FULL-STACK · WEB APP",
    "title": "Resume Builder",
    "mark": "CV",
    "caption": "EDIT / PREVIEW / SAVE",
    "focus": "Resume editing",
    "approach": "JavaScript · Node.js · MongoDB",
    "status": "Runs locally",
    "summary": "A web app for writing a resume with a live preview and saving it to an account.",
    "overview": "Users sign up, create a resume, fill in each section, and see the finished page as they type. They can come back later to edit or delete it.",
    "problem": "Editing a resume in a document often breaks the layout. Keeping the content separate from the design makes changes easier.",
    "features": [
      "Live preview while editing",
      "Create, update, and delete saved resumes",
      "Sign-in with JWT and hashed passwords",
      "Docker Compose setup for the backend and database"
    ],
    "implementation": "The front end uses plain JavaScript. An Express API stores users and resumes in MongoDB, and checks the user before every resume request.",
    "evidence": "The editor, accounts, and saved resumes are in the repository today. AI writing suggestions are not part of the app yet.",
    "tags": [
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Docker"
    ],
    "repo": "https://github.com/nitishrudra3510/Ai-Resume-Builder"
  },
  "fraud": {
    "number": "05 — 05",
    "eyebrow": "MACHINE LEARNING · ON-DEVICE",
    "title": "On-Device Fraud Detection",
    "mark": "AI",
    "caption": "SIGNALS / RISK / REVIEW",
    "focus": "Behaviour-based risk",
    "approach": "Python · TensorFlow · Streamlit",
    "status": "Prototype",
    "summary": "A prototype that spots unusual behaviour on a device and turns it into one risk score.",
    "overview": "Separate agents look at typing, app use, and movement. A decision step combines their results into a risk score, which is shown on a Streamlit dashboard.",
    "problem": "Many fraud checks send personal behaviour data to a server. Checking it on the device can keep that data private and give a faster answer.",
    "features": [
      "One-Class SVM, Isolation Forest, and autoencoder models",
      "CNN and LSTM models for movement data",
      "Models converted to TensorFlow Lite",
      "Streamlit dashboard for reviewing results"
    ],
    "implementation": "The models are written in Python with TensorFlow and scikit-learn. The neural network models are converted to TensorFlow Lite so that they are small enough for a device.",
    "evidence": "The repository includes a synthetic data generator for testing. Results on made-up data do not prove real-world accuracy, so testing on real behaviour data is the next step.",
    "tags": [
      "Python",
      "TensorFlow",
      "scikit-learn",
      "TensorFlow Lite",
      "Streamlit"
    ],
    "repo": "https://github.com/nitishrudra3510/OnDevice-Fraud-Detection"
  }
};
const params = new URLSearchParams(location.search);
const requested = params.get('project');
const key = Object.hasOwn(projects, requested) ? requested : 'tickets';
const project = projects[key];
const demoLink = document.getElementById('caseDemo');
if (demoLink && project.demo) { demoLink.href = project.demo; demoLink.hidden = false; }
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
