const storageKey = 'studyHubPortal';
const SEED_VERSION = 2;
const defaultState = {
  seedVersion: SEED_VERSION,
  user: { name: 'Parth', email: 'parth@student.edu', course: 'B.Tech Computer Engineering', semester: 'Semester 6' },
  downloads: [],
  materials: [
    { id: 'm1', type: 'Notes', title: 'Database Management Systems', subject: 'Database Management', topic: 'Normalization, SQL and transactions', size: '2.4 MB', color: 'coral' },
    { id: 'm2', type: 'PDF', title: 'Web Development with PHP', subject: 'Web Technology', topic: 'PHP sessions, forms and MySQL', size: '4.8 MB', color: 'violet' },
    { id: 'm3', type: 'Tutorial', title: 'Operating Systems: Unit 3', subject: 'Operating Systems', topic: 'Deadlocks and memory management', size: '1.8 MB', color: 'mint' },
    { id: 'm4', type: 'Notes', title: 'Software Engineering Quick Notes', subject: 'Software Engineering', topic: 'SDLC models and estimation', size: '3.1 MB', color: 'gold' },
    { id: 'm5', type: 'PDF', title: 'Computer Networks Essentials', subject: 'Computer Networks', topic: 'TCP/IP, routing and security', size: '5.6 MB', color: 'blue' },
    { id: 'm6', type: 'Tutorial', title: 'JavaScript DOM Crash Course', subject: 'Web Technology', topic: 'Events, fetch and local storage', size: '1.2 MB', color: 'coral' },
    { id: 'm7', type: 'Notes', title: 'Data Structures Revision Pack', subject: 'Data Structures', topic: 'Trees, graphs and complexity', size: '2.1 MB', color: 'mint' },
    { id: 'm8', type: 'PDF', title: 'Artificial Intelligence Overview', subject: 'Artificial Intelligence', topic: 'Search algorithms and agents', size: '3.8 MB', color: 'violet' }
  ],
  papers: [
    { id: 'p1', year: '2024', subject: 'Web Technology', code: 'WT-315', pages: 8 },
    { id: 'p2', year: '2023', subject: 'Database Management', code: 'DBMS-313', pages: 6 },
    { id: 'p3', year: '2022', subject: 'Operating Systems', code: 'OS-314', pages: 7 },
    { id: 'p4', year: '2024', subject: 'Software Engineering', code: 'SE-316', pages: 5 },
    { id: 'p5', year: '2021', subject: 'Computer Networks', code: 'CN-312', pages: 6 }
  ],
  projects: [
    { id: 'x1', title: 'College Placement Management System', abstract: 'A recruitment workflow for students, administrators and recruiters.', tech: 'PHP · MySQL · Bootstrap', modules: 'Student, Admin, Recruiter', level: 'Advanced', color: 'coral' },
    { id: 'x2', title: 'Student Attendance Management System', abstract: 'Record attendance, generate reports and keep class participation visible.', tech: 'PHP · MySQL', modules: 'Students, Faculty, Reports', level: 'Intermediate', color: 'mint' },
    { id: 'x3', title: 'Library Management System', abstract: 'Manage book issue and return records with student history.', tech: 'PHP · MySQL · JavaScript', modules: 'Books, Students, Returns', level: 'Intermediate', color: 'violet' },
    { id: 'x4', title: 'Online Quiz System', abstract: 'Create MCQ tests with automatic scoring and result generation.', tech: 'PHP · MySQL · CSS', modules: 'Questions, Quiz, Results', level: 'Beginner', color: 'gold' },
    { id: 'x5', title: 'Expense Tracker', abstract: 'Track income and expenses with useful monthly summaries.', tech: 'PHP · MySQL · Chart.js', modules: 'Transactions, Categories, Reports', level: 'Beginner', color: 'blue' },
    { id: 'x6', title: 'Student Result Management System', abstract: 'Enter marks and generate grades and printable results.', tech: 'PHP · MySQL', modules: 'Marks, Grades, Result cards', level: 'Intermediate', color: 'coral' },
    { id: 'x7', title: 'Notes Sharing System', abstract: 'Students upload and download notes organised by subject and semester, with search and a most-downloaded list.', tech: 'PHP · MySQL · Bootstrap', modules: 'Upload, Subject-wise library, Download', level: 'Beginner', color: 'mint' },
    { id: 'x8', title: 'College Event Management System', abstract: 'Publish college events, register participants online and keep attendance and participant lists for organisers.', tech: 'PHP · MySQL · JavaScript', modules: 'Events, Registration, Participants', level: 'Intermediate', color: 'violet' },
    { id: 'x9', title: 'Online Voting System', abstract: 'Secure election portal for student council polls with voter verification, one vote per student and live results for the admin.', tech: 'PHP · MySQL · Bootstrap', modules: 'Admin, Voter, Candidates, Results', level: 'Intermediate', color: 'gold' },
    { id: 'x10', title: 'Hostel Management System', abstract: 'Room allotment, fee tracking, visitor log and complaint handling for a college hostel.', tech: 'PHP · MySQL · Bootstrap', modules: 'Rooms, Students, Fees, Complaints', level: 'Intermediate', color: 'blue' },
    { id: 'x11', title: 'Student Feedback System', abstract: 'Collect anonymous course and faculty feedback with rating forms and summary reports for the department.', tech: 'PHP · MySQL · Chart.js', modules: 'Forms, Ratings, Reports', level: 'Beginner', color: 'coral' },
    { id: 'x12', title: 'Timetable Generator', abstract: 'Builds a clash-free weekly timetable from subjects, faculty availability and room capacity.', tech: 'PHP · MySQL · JavaScript', modules: 'Subjects, Faculty, Rooms, Scheduler', level: 'Advanced', color: 'mint' }
  ],
  viva: [
    { subject: 'PHP & MySQL', question: 'What is the difference between GET and POST?', answer: 'GET adds data to the URL, while POST sends data in the request body and is safer for form submission and sensitive information.' },
    { subject: 'Database', question: 'What is normalization?', answer: 'Normalization organizes data into related tables to reduce redundancy and improve data integrity.' },
    { subject: 'Operating Systems', question: 'What is a deadlock?', answer: 'A deadlock occurs when two or more processes are waiting on resources that are held by each other, so none can proceed.' },
    { subject: 'Web Technology', question: 'What is localStorage?', answer: 'localStorage persists key-value data in the browser for the same origin, which is useful for saving UI state or quick preferences.' }
  ]
};

let state = JSON.parse(localStorage.getItem(storageKey) || 'null') || JSON.parse(JSON.stringify(defaultState));
function migrateState() {
  if ((state.seedVersion || 1) >= SEED_VERSION) return;
  const have = new Set(state.projects.map(project => project.id));
  defaultState.projects.forEach(project => {
    if (!have.has(project.id)) state.projects.push({ ...project });
  });
  state.seedVersion = SEED_VERSION;
  saveState();
}
migrateState();
let currentView = 'dashboard';
let materialQuery = '';
let projectQuery = '';
let materialFilter = 'All';
let signInMode = false;

const app = document.getElementById('app');
const toast = document.getElementById('toast');
const authScreen = document.getElementById('authScreen');
const portal = document.getElementById('portal');
const authForm = document.getElementById('authForm');
const authSwitchBtn = document.querySelector('#authSwitch button');


const PROJECT_COLORS = ['coral', 'mint', 'violet', 'gold', 'blue'];
const PROJECT_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function safeUrl(value) {
  try {
    const url = new URL(String(value || '').trim());
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
  } catch (error) {
    return '';
  }
}

function toList(value) {
  const seen = new Set();
  return String(value || '')
    .split(/[,·|]/)
    .map(part => part.trim())
    .filter(part => part && !seen.has(part.toLowerCase()) && seen.add(part.toLowerCase()));
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function notify(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
}

function setView(view) {
  currentView = view;
  document.querySelectorAll('.nav-link[data-view]').forEach(button => {
    button.classList.toggle('active', button.dataset.view === view);
  });

  const titleMap = {
    dashboard: 'Dashboard',
    groups: 'Study groups',
    community: 'Community',
    materials: 'Study material',
    papers: 'Question papers',
    projects: 'Mini projects',
    viva: 'Viva preparation',
    profile: 'My profile'
  };

  const pageTitle = document.getElementById('pageTitle');
  if (pageTitle) pageTitle.textContent = titleMap[view] || 'Dashboard';
  render();
}

function materialCard(item) {
  const icon = item.type === 'PDF' ? 'PDF' : item.type === 'Tutorial' ? '▶' : '▤';
  return `
    <article class="material-card">
      <div class="material-icon ${escapeHtml(item.color)}">${icon}</div>
      <div class="card-label">${escapeHtml(item.type)}<span>${escapeHtml(item.size)}</span></div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.topic)}</p>
      <footer>
        <b>${escapeHtml(item.subject)}</b>
        <button class="download" data-download="${escapeHtml(item.id)}">↓ Save copy</button>
      </footer>
    </article>
  `;
}

function projectCard(item) {
  const label = item.custom ? 'Added by you' : 'Mini project';
  const level = item.level ? ` · ${escapeHtml(item.level)}` : '';
  return `
    <article class="project-card">
      <div class="project-top">
        <span class="project-icon ${escapeHtml(item.color)}">${escapeHtml((item.title[0] || '?').toUpperCase())}</span>
        <span class="project-tag">${label}${level}</span>
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.abstract)}</p>
      <footer>
        <span>${escapeHtml(item.tech)}</span>
        <button class="outline-button" data-project="${escapeHtml(item.id)}">View details</button>
      </footer>
    </article>
  `;
}

function bindCommonActions() {
  document.querySelectorAll('[data-go]').forEach(button => {
    button.onclick = () => setView(button.dataset.go);
  });

  document.querySelectorAll('[data-download]').forEach(button => {
    button.onclick = () => {
      const item = state.materials.find(material => material.id === button.dataset.download);
      download(item ? item.title : 'Study material');
    };
  });

  document.querySelectorAll('[data-project]').forEach(button => {
    button.onclick = () => {
      const project = state.projects.find(item => item.id === button.dataset.project);
      if (project) showProject(project);
    };
  });
}

function renderDashboard() {
  const recentResources = [
    { name: 'Python Programming Notes', subject: 'Python', action: 'View' },
    { name: 'DBMS Important Questions', subject: 'DBMS', action: 'View' },
    { name: 'College Placement Management System', subject: 'Web Technology', action: 'View' },
    { name: 'Computer Networks Notes', subject: 'CN', action: 'View' }
  ];

  const recommendedProjects = [
    'College Placement Management System',
    'Library Management System',
    'Student Attendance Management System',
    'Online Quiz System',
    'Student Result Management System'
  ];

  app.innerHTML = `
    <section class="studyhub-dashboard">
      <header class="studyhub-header">
        <div class="studyhub-brand">
          <span class="studyhub-logo">S</span>
          <div>
            <strong>Study Hub</strong>
          </div>
        </div>

        <nav class="studyhub-nav">
          <button class="top-nav-link active" data-go="dashboard">Dashboard</button>
          <button class="top-nav-link" data-go="materials">Study Materials</button>
          <button class="top-nav-link" data-go="projects">Mini Projects</button>
          <button class="top-nav-link" data-go="viva">Viva Questions</button>
          <button class="top-nav-link" data-go="profile">Profile</button>
        </nav>

        <button class="logout-btn">Logout</button>
      </header>

      <section class="welcome-panel">
        <div>
          <p class="eyebrow">Student Dashboard</p>
          <h1>Welcome back, Parth!</h1>
          <p>Continue your learning and explore study resources.</p>
        </div>
        <div class="welcome-badge">Learning streak</div>
      </section>

      <section class="stats-grid">
        <article class="stat-card">
          <span class="stat-icon coral-bg">📚</span>
          <div>
            <small>Study Materials</small>
            <strong>25</strong>
          </div>
        </article>
        <article class="stat-card">
          <span class="stat-icon gold-bg">🎯</span>
          <div>
            <small>Viva Questions</small>
            <strong>50</strong>
          </div>
        </article>
        <article class="stat-card">
          <span class="stat-icon mint-bg">📥</span>
          <div>
            <small>Downloads</small>
            <strong>18</strong>
          </div>
        </article>
      </section>

      <section class="dashboard-main-grid">
        <div class="dashboard-card">
          <div class="card-header">
            <h2>📚 Study Materials</h2>
            <button class="secondary-btn" data-go="materials">Browse all</button>
          </div>
          <div class="mini-resource-list">
            ${state.materials.slice(0, 4).map(item => `
              <div class="mini-resource-item">
                <div class="mini-icon ${item.color}">${item.type === 'PDF' ? 'PDF' : item.type === 'Tutorial' ? '▶' : '▤'}</div>
                <div>
                  <strong>${item.title}</strong>
                  <small>${item.subject}</small>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

      </section>

      <section class="dashboard-bottom-grid">
        <div class="dashboard-card">
          <div class="card-header">
            <h2>📝 Question Papers</h2>
            <button class="secondary-btn" data-go="papers">Access</button>
          </div>
          <div class="resource-table">
            ${state.papers.slice(0, 2).map(paper => `
              <div class="resource-row">
                <span>${paper.code}</span>
                <span>${paper.subject}</span>
                <button class="link-btn">View</button>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="dashboard-card">
          <div class="card-header">
            <h2>🎤 Viva Preparation</h2>
            <button class="secondary-btn" data-go="viva">Practice</button>
          </div>
          <div class="viva-mini-list">
            ${state.viva.slice(0, 3).map(item => `
              <div class="viva-row">
                <strong>${item.subject}</strong>
                <span>${item.question}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="dashboard-bottom-grid wide-grid">
        <div class="dashboard-card">
          <div class="card-header">
            <h2>Recent Resources</h2>
          </div>
          <div class="recent-resource-table">
            ${recentResources.map(item => `
              <div class="recent-row">
                <span>${item.name}</span>
                <span>${item.subject}</span>
                <button class="link-btn">${item.action}</button>
              </div>
            `).join('')}
          </div>
        </div>

      </section>
    </section>
  `;

  bindCommonActions();
  document.querySelector('.logout-btn')?.addEventListener('click', () => {
    localStorage.removeItem('studyHubAuth');
    location.reload();
  });
}

function renderMaterials() {
  const subjects = ['All', ...new Set(state.materials.map(item => item.subject))];
  const results = state.materials.filter(item => {
    const textMatches = !materialQuery || `${item.title} ${item.subject} ${item.topic}`.toLowerCase().includes(materialQuery.toLowerCase());
    const filterMatches = materialFilter === 'All' || item.subject === materialFilter;
    return textMatches && filterMatches;
  });

  app.innerHTML = `
    <section class="page-intro">
      <div><p class="eyebrow">RESOURCE LIBRARY</p><h1>Study material</h1><p>Find notes, tutorials and PDFs organized around your subjects.</p></div>
      <button class="primary" id="addMaterial">＋ Add material</button>
    </section>

    <div class="filter-row">
      <div class="search-box">⌕<input id="librarySearch" value="${materialQuery}" placeholder="Search by topic or subject"></div>
      <select id="subjectFilter">
        ${subjects.map(subject => `<option ${materialFilter === subject ? 'selected' : ''}>${subject}</option>`).join('')}
      </select>
    </div>

    <div class="result-line"><strong>${results.length} resources</strong><span>${materialQuery ? `Results for “${materialQuery}”` : 'Recently added'}</span></div>
    <div class="material-grid">${results.length ? results.map(materialCard).join('') : '<div class="empty wide">No matching resources. Try another subject or topic.</div>'}</div>
  `;

  const librarySearch = document.getElementById('librarySearch');
  if (librarySearch) {
    librarySearch.oninput = (event) => {
      materialQuery = event.target.value;
      render();
    };
  }

  const subjectFilter = document.getElementById('subjectFilter');
  if (subjectFilter) {
    subjectFilter.onchange = (event) => {
      materialFilter = event.target.value;
      render();
    };
  }

  const addButton = document.getElementById('addMaterial');
  if (addButton) addButton.onclick = addMaterial;
  bindCommonActions();
}

function renderPapers() {
  app.innerHTML = `
    <section class="page-intro">
      <div><p class="eyebrow">EXAM ARCHIVE</p><h1>Previous-year papers</h1><p>Practice with GTU-style papers before your next exam.</p></div>
      <button class="secondary" id="paperFilter">All subjects⌄</button>
    </section>
    <div class="notice"><span>✦</span><div><strong>Exam prep shortcut</strong><p>Pair a question paper with related subject notes for focused revision.</p></div></div>
    <section class="paper-table">
      <div class="table-head"><span>Paper</span><span>Subject</span><span>Year</span><span>Pages</span><span></span></div>
      ${state.papers.map(paper => `
        <div class="paper-row">
          <div><b>${paper.code}</b><small>GTU question paper</small></div>
          <span>${paper.subject}</span>
          <span class="year-badge">${paper.year}</span>
          <span>${paper.pages} pages</span>
          <button class="download" data-paper="${paper.id}">↓ Download</button>
        </div>
      `).join('')}
    </section>
  `;

  const paperBtn = document.getElementById('paperFilter');
  if (paperBtn) paperBtn.onclick = () => notify('Subject filters are ready for your next paper set');

  document.querySelectorAll('[data-paper]').forEach(button => {
    button.onclick = () => download(`Question paper ${button.dataset.paper}`);
  });
}

function filterProjects() {
  const query = projectQuery.trim().toLowerCase();
  return state.projects.filter(project => `${project.title} ${project.abstract} ${project.tech} ${project.modules}`.toLowerCase().includes(query));
}

function renderProjects() {
  app.innerHTML = `
    <section class="page-intro">
      <div><p class="eyebrow">PRACTICAL BUILDS</p><h1>Mini projects</h1><p>Explore abstracts, technologies and modules, or add a project of your own.</p></div>
      <button class="primary" id="addProject">＋ Add project</button>
    </section>
    <div class="project-filter">
      <div class="search-box">⌕<input id="projectSearch" value="${escapeHtml(projectQuery)}" placeholder="Search project title, technology or module" aria-label="Search projects"></div>
      <span id="projectCount"></span>
    </div>
    <div class="project-grid" id="projectGrid"></div>
  `;

  const grid = document.getElementById('projectGrid');
  const count = document.getElementById('projectCount');

  const update = () => {
    const results = filterProjects();
    count.textContent = projectQuery.trim()
      ? `${results.length} of ${state.projects.length} projects`
      : `${state.projects.length} project blueprints`;
    grid.innerHTML = results.length
      ? results.map(projectCard).join('')
      : `<div class="empty wide">No projects match “${escapeHtml(projectQuery)}”.<br><button class="link-button" id="addProjectEmpty">＋ Add it as a new project</button></div>`;
    bindCommonActions();
    const emptyAdd = document.getElementById('addProjectEmpty');
    if (emptyAdd) emptyAdd.onclick = () => openProjectForm(null, projectQuery.trim());
  };

  document.getElementById('projectSearch').oninput = (event) => {
    projectQuery = event.target.value;
    update();
  };
  document.getElementById('addProject').onclick = () => openProjectForm();
  update();
}

function renderViva() {
  app.innerHTML = `
    <section class="page-intro">
      <div><p class="eyebrow">PRESENT WITH CONFIDENCE</p><h1>Viva preparation</h1><p>Practice common questions and reveal answers when ready.</p></div>
      <span class="score-pill">${state.viva.length} questions</span>
    </section>
    <div class="viva-grid">${state.viva.map((item, index) => `
      <article class="viva-card">
        <span>0${index + 1} · ${item.subject}</span>
        <h3>${item.question}</h3>
        <button class="reveal" data-answer="${index}">Reveal answer <b>↓</b></button>
        <p class="answer" id="answer-${index}">${item.answer}</p>
      </article>
    `).join('')}</div>
  `;

  document.querySelectorAll('[data-answer]').forEach(button => {
    button.onclick = () => {
      const answer = document.getElementById(`answer-${button.dataset.answer}`);
      if (!answer) return;
      answer.classList.toggle('show');
      button.innerHTML = answer.classList.contains('show') ? 'Hide answer <b>↑</b>' : 'Reveal answer <b>↓</b>';
    };
  });
}

function renderProfile() {
  app.innerHTML = `
    <section class="page-intro">
      <div><p class="eyebrow">YOUR ACCOUNT</p><h1>Student profile</h1><p>Keep your learning details close to your activity.</p></div>
      <button class="primary" id="editProfile">Edit profile</button>
    </section>
    <section class="profile-layout">
      <article class="profile-card">
        <div class="profile-large">${initials(state.user.name)}</div>
        <h2>${state.user.name}</h2>
        <p>${state.user.email}</p>
        <span class="course-tag">${state.user.course}</span>
        <div class="profile-details">
          <div><small>Semester</small><strong>${state.user.semester}</strong></div>
          <div><small>Materials downloaded</small><strong>${state.downloads.length}</strong></div>
        </div>
      </article>
      <article class="panel activity">
        <div class="section-head"><div><p class="eyebrow">ACTIVITY</p><h2>Recent downloads</h2></div></div>
        ${state.downloads.length ? state.downloads.slice(-5).reverse().map(item => `
          <div class="activity-row"><span class="activity-icon">↓</span><div><strong>${item.name}</strong><small>${item.date}</small></div></div>
        `).join('') : '<div class="empty">Downloaded materials will appear here.</div>'}
      </article>
    </section>
  `;

  const editButton = document.getElementById('editProfile');
  if (editButton) editButton.onclick = editProfile;
}

function render() {
  if (currentView === 'dashboard') renderDashboard();
  if (currentView === 'materials') renderMaterials();
  if (currentView === 'papers') renderPapers();
  if (currentView === 'projects') renderProjects();
  if (currentView === 'viva') renderViva();
  if (currentView === 'profile') renderProfile();

  const count = document.getElementById('materialCount');
  if (count) count.textContent = state.materials.length;
}

function download(name) {
  state.downloads.push({ name, date: new Date().toLocaleDateString() });
  saveState();
  notify(`${name} saved to your downloads`);
}

function showProject(project) {
  const modalRoot = document.getElementById('modalRoot');
  if (!modalRoot) return;
  const link = safeUrl(project.link);
  const files = '<div class="code-preview">/src<br>├── config.php<br>├── index.php<br>├── admin/<br>└── README.md</div>';
  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal project-form" role="dialog" aria-modal="true" aria-labelledby="projectTitle">
        <span class="modal-kicker">${project.custom ? 'YOUR PROJECT' : 'MINI PROJECT'}</span>
        <h2 id="projectTitle">${escapeHtml(project.title)}</h2>
        <p>${escapeHtml(project.abstract)}</p>
        <div class="detail-grid">
          <div><small>Technologies</small><strong>${escapeHtml(project.tech) || '—'}</strong></div>
          <div><small>Modules</small><strong>${escapeHtml(project.modules) || '—'}</strong></div>
          ${project.level ? `<div><small>Difficulty</small><strong>${escapeHtml(project.level)}</strong></div>` : ''}
          ${link ? `<div><small>Source code</small><strong><a class="project-link" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">Open link ↗</a></strong></div>` : ''}
        </div>
        ${project.custom ? '' : files}
        <div class="modal-actions">
          ${project.custom ? '<button class="danger-button" id="deleteProject">Delete</button><button class="secondary" id="editProject">Edit</button>' : ''}
          <button class="secondary" data-close>Close</button>
          <button class="primary" id="saveOutline">↓ Save project outline</button>
        </div>
      </div>
    </div>
  `;

  const closeButton = document.querySelector('[data-close]');
  if (closeButton) closeButton.onclick = closeModal;
  document.getElementById('saveOutline').onclick = () => {
    download(`${project.title} outline`);
    closeModal();
  };

  const editButton = document.getElementById('editProject');
  if (editButton) editButton.onclick = () => openProjectForm(project.id);

  const deleteButton = document.getElementById('deleteProject');
  if (deleteButton) {
    deleteButton.onclick = () => {
      if (!deleteButton.dataset.confirm) {
        deleteButton.dataset.confirm = '1';
        deleteButton.textContent = 'Click again to delete';
        return;
      }
      state.projects = state.projects.filter(item => item.id !== project.id);
      saveState();
      closeModal();
      render();
      notify('Project deleted');
    };
  }
}

function openProjectForm(projectId, presetTitle) {
  const modalRoot = document.getElementById('modalRoot');
  if (!modalRoot) return;
  const existing = projectId ? state.projects.find(item => item.id === projectId) : null;
  const values = existing || { title: presetTitle || '', abstract: '', tech: '', modules: '', level: 'Intermediate', link: '' };

  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal project-form" role="dialog" aria-modal="true" aria-labelledby="projectFormTitle">
        <span class="modal-kicker">${existing ? 'EDIT PROJECT' : 'NEW PROJECT'}</span>
        <h2 id="projectFormTitle">${existing ? 'Edit project' : 'Add a mini project'}</h2>
        <p>Describe what the project does so other students can decide if it fits their course.</p>
        <div class="form-grid">
          <label>Project title *
            <input id="pfTitle" maxlength="80" value="${escapeHtml(values.title)}" placeholder="e.g. Online Voting System" autocomplete="off">
            <small class="field-error" id="pfTitleErr"></small>
          </label>
          <label>Abstract *
            <textarea id="pfAbstract" maxlength="400" placeholder="What problem does it solve, and who uses it?">${escapeHtml(values.abstract)}</textarea>
            <small class="field-hint"><span id="pfCount">0</span> / 400 characters (20 minimum)</small>
            <small class="field-error" id="pfAbstractErr"></small>
          </label>
          <label>Technologies *
            <input id="pfTech" value="${escapeHtml(toList(values.tech).join(', '))}" placeholder="PHP, MySQL, Bootstrap" autocomplete="off">
            <small class="field-hint">Separate with commas</small>
            <small class="field-error" id="pfTechErr"></small>
          </label>
          <label>Modules
            <input id="pfModules" value="${escapeHtml(toList(values.modules).join(', '))}" placeholder="Admin, Student, Reports" autocomplete="off">
          </label>
          <div class="form-two">
            <label>Difficulty
              <select id="pfLevel">${PROJECT_LEVELS.map(level => `<option${level === (values.level || 'Intermediate') ? ' selected' : ''}>${level}</option>`).join('')}</select>
            </label>
            <label>Source code link
              <input id="pfLink" type="url" value="${escapeHtml(values.link || '')}" placeholder="https://github.com/…" autocomplete="off">
              <small class="field-error" id="pfLinkErr"></small>
            </label>
          </div>
        </div>
        <div class="modal-actions">
          <button class="secondary" data-close>Cancel</button>
          <button class="primary" id="pfSave">${existing ? 'Save changes' : 'Add project'}</button>
        </div>
      </div>
    </div>
  `;

  const field = id => document.getElementById(id);
  const closeButton = document.querySelector('[data-close]');
  if (closeButton) closeButton.onclick = closeModal;

  const abstract = field('pfAbstract');
  const counter = field('pfCount');
  const updateCount = () => { counter.textContent = abstract.value.length; };
  abstract.oninput = updateCount;
  updateCount();

  const setError = (inputId, message) => {
    const input = field(inputId);
    const error = field(`${inputId}Err`);
    if (error) error.textContent = message || '';
    if (input) {
      input.classList.toggle('invalid', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    return Boolean(message);
  };

  field('pfSave').onclick = () => {
    const title = field('pfTitle').value.trim().replace(/\s+/g, ' ');
    const abstractText = abstract.value.trim();
    const tech = toList(field('pfTech').value);
    const modules = toList(field('pfModules').value);
    const rawLink = field('pfLink').value.trim();
    const link = rawLink ? safeUrl(rawLink) : '';

    const duplicate = state.projects.some(item => item.id !== (existing && existing.id) && item.title.toLowerCase() === title.toLowerCase());
    const failures = [
      setError('pfTitle', !title ? 'Enter a project title.' : title.length < 3 ? 'Use at least 3 characters.' : duplicate ? 'A project with this title already exists.' : ''),
      setError('pfAbstract', abstractText.length < 20 ? 'Write at least 20 characters so the project is easy to understand.' : ''),
      setError('pfTech', !tech.length ? 'Add at least one technology.' : ''),
      setError('pfLink', rawLink && !link ? 'Enter a full link starting with http:// or https://.' : '')
    ];
    if (failures.some(Boolean)) {
      const firstInvalid = modalRoot.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const data = {
      title,
      abstract: abstractText,
      tech: tech.join(' · '),
      modules: modules.join(', '),
      level: field('pfLevel').value,
      link
    };

    if (existing) {
      Object.assign(existing, data);
    } else {
      state.projects.unshift({
        id: `x${Date.now()}`,
        ...data,
        color: PROJECT_COLORS[state.projects.length % PROJECT_COLORS.length],
        custom: true
      });
    }

    saveState();
    closeModal();
    projectQuery = '';
    setView('projects');
    notify(existing ? 'Project updated' : 'Project added to Mini projects');
  };

  modalRoot.querySelector('.modal').addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.tagName === 'INPUT') {
      event.preventDefault();
      field('pfSave').click();
    }
  });

  field('pfTitle').focus();
}

function closeModal() {
  const modalRoot = document.getElementById('modalRoot');
  if (modalRoot) modalRoot.innerHTML = '';
}

function addMaterial() {
  const modalRoot = document.getElementById('modalRoot');
  if (!modalRoot) return;

  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal">
        <span class="modal-kicker">ADMIN QUICK ADD</span>
        <h2>Add study material</h2>
        <div class="form-grid">
          <label>Title<input id="newTitle" placeholder="e.g. Computer graphics notes"></label>
          <label>Subject<input id="newSubject" placeholder="e.g. Computer Graphics"></label>
          <label>Topic<input id="newTopic" placeholder="What does it cover?"></label>
          <label>Type<select id="newType"><option>Notes</option><option>PDF</option><option>Tutorial</option></select></label>
        </div>
        <div class="modal-actions"><button class="secondary" data-close>Cancel</button><button class="primary" id="saveMaterial">Add material</button></div>
      </div>
    </div>
  `;

  const closeButton = document.querySelector('[data-close]');
  if (closeButton) closeButton.onclick = closeModal;

  document.getElementById('saveMaterial').onclick = () => {
    const title = document.getElementById('newTitle').value.trim();
    if (!title) return;

    state.materials.unshift({
      id: `m${Date.now()}`,
      title,
      subject: document.getElementById('newSubject').value.trim() || 'General',
      topic: document.getElementById('newTopic').value.trim() || 'Newly added resource',
      type: document.getElementById('newType').value,
      size: 'New',
      color: 'coral'
    });

    saveState();
    closeModal();
    setView('materials');
    notify('Material added to the library');
  };
}

function editProfile() {
  const modalRoot = document.getElementById('modalRoot');
  if (!modalRoot) return;

  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal">
        <span class="modal-kicker">STUDENT ACCOUNT</span>
        <h2>Edit profile</h2>
        <div class="form-grid">
          <label>Full name<input id="profileName" value="${state.user.name}"></label>
          <label>Email<input id="profileEmail" value="${state.user.email}"></label>
          <label>Course<input id="profileCourse" value="${state.user.course}"></label>
          <label>Semester<input id="profileSemester" value="${state.user.semester}"></label>
        </div>
        <div class="modal-actions"><button class="secondary" data-close>Cancel</button><button class="primary" id="saveProfile">Save profile</button></div>
      </div>
    </div>
  `;

  const closeButton = document.querySelector('[data-close]');
  if (closeButton) closeButton.onclick = closeModal;

  document.getElementById('saveProfile').onclick = () => {
    state.user = {
      name: document.getElementById('profileName').value.trim() || state.user.name,
      email: document.getElementById('profileEmail').value.trim() || state.user.email,
      course: document.getElementById('profileCourse').value.trim() || state.user.course,
      semester: document.getElementById('profileSemester').value.trim() || state.user.semester
    };

    saveState();
    closeModal();
    renderProfile();
    notify('Profile updated');
  };
}

function showPortal() {
  if (authScreen) authScreen.style.display = 'none';
  if (portal) portal.classList.remove('portal-hidden');
  const profileName = document.querySelector('.profile-mini strong');
  if (profileName) profileName.textContent = state.user.name;
  const avatar = document.querySelector('.profile-mini .avatar');
  if (avatar) avatar.textContent = initials(state.user.name);
}

function toggleAuthMode(nextMode) {
  signInMode = nextMode;
  const authTitle = document.getElementById('authTitle');
  const authAction = document.getElementById('authAction');
  const authName = document.getElementById('authName');
  const authSwitch = document.getElementById('authSwitch');

  if (authTitle) authTitle.textContent = signInMode ? 'Welcome back to StudyHub' : 'Your study space awaits.';
  if (authAction) authAction.textContent = signInMode ? 'Sign in' : 'Create account';
  if (authName) {
    authName.style.display = signInMode ? 'none' : 'block';
    authName.required = !signInMode;
  }
  if (authSwitch) {
    authSwitch.innerHTML = signInMode ? 'New here? <button type="button">Create account</button>' : 'Already a member? <button type="button">Sign in</button>';
    authSwitch.querySelector('button').onclick = () => toggleAuthMode(!signInMode);
  }
}

function bindSidebar() {
  document.querySelectorAll('[data-view]').forEach(button => {
    button.onclick = () => {
      const view = button.dataset.view;
      if (view === 'groups' || view === 'community') return;
      setView(view);
    };
  });

  const adminButton = document.getElementById('adminAdd');
  if (adminButton) adminButton.onclick = addMaterial;

  const signOutBtn = document.getElementById('signOutBtn');
  if (signOutBtn) {
    signOutBtn.onclick = () => {
      localStorage.removeItem('studyHubAuth');
      location.reload();
    };
  }

  const searchTrigger = document.getElementById('searchTrigger');
  if (searchTrigger) {
    searchTrigger.onclick = () => {
      setView('materials');
      setTimeout(() => document.getElementById('librarySearch')?.focus(), 0);
    };
  }

  const resetData = document.getElementById('resetData');
  if (resetData) {
    resetData.onclick = () => {
      if (window.confirm('Reset the StudyHub demo content?')) {
        state = JSON.parse(JSON.stringify(defaultState));
        saveState();
        setView('dashboard');
        notify('Demo data reset');
      }
    };
  }
}

function initAuth() {
  if (authSwitchBtn) authSwitchBtn.onclick = () => toggleAuthMode(!signInMode);

  if (authForm) {
    authForm.onsubmit = (event) => {
      event.preventDefault();
      const email = document.getElementById('authEmail').value.trim();
      if (!email) return;

      if (!signInMode) {
        const name = document.getElementById('authName').value.trim();
        if (name) state.user.name = name;
        state.user.email = email;
        saveState();
      }

      localStorage.setItem('studyHubAuth', email);
      showPortal();
      notify(signInMode ? 'Welcome back' : 'Your StudyHub account is ready');
    };
  }

  showPortal();
}

function applyThemeState() {
  const enabled = localStorage.getItem('studyHubLightMode') === 'true';
  const accent = localStorage.getItem('studyHubAccent');
  if (accent) document.documentElement.style.setProperty('--coral', accent);
  const brandAccent = localStorage.getItem('studyHubBrandAccent');
  if (brandAccent) document.documentElement.style.setProperty('--study-accent', brandAccent);
  document.body.classList.toggle('light-mode', enabled);
  const toggleButton = document.querySelector('[data-setting="light"]');
  if (toggleButton) toggleButton.classList.toggle('on', enabled);
}

function initThemeToggle() {
  const toggleButton = document.querySelector('[data-setting="light"]');
  if (toggleButton) {
    toggleButton.onclick = () => {
      const enabled = !document.body.classList.contains('light-mode');
      localStorage.setItem('studyHubLightMode', String(enabled));
      applyThemeState();
    };
  }
  applyThemeState();
}

function loadReferenceTheme() {
  if (document.querySelector('link[data-reference-theme]')) return;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'reference-theme.css';
  stylesheet.dataset.referenceTheme = 'true';
  document.head.appendChild(stylesheet);
}

function buildCustomizer() {
  if (document.getElementById('customizerPanel')) return;

  const panel = document.createElement('aside');
  panel.id = 'customizerPanel';
  panel.className = 'customizer-panel';
  panel.innerHTML = `
    <div class="customizer-title">
      <span>✦ AI Study Assistant</span>
      <button type="button" class="customizer-close" aria-label="Close AI bot">×</button>
    </div>

    <div class="assistant-area">
      <div class="assistant-bubble bot">Hi Parth! I can help with revision, project ideas, and quick study tips.</div>
      <div class="assistant-suggestions">
        <button type="button" class="assistant-chip">Explain DBMS</button>
        <button type="button" class="assistant-chip">Project idea</button>
        <button type="button" class="assistant-chip">Viva prep</button>
      </div>
      <div class="assistant-input-row">
        <input type="text" placeholder="Ask StudyHub AI..." aria-label="AI prompt">
        <button type="button" class="assistant-send">Send</button>
      </div>
    </div>

    <span class="customizer-label">🎨 Portal themes (12)</span>
    <button type="button" class="random-theme-button">↻ Random color</button>
    <div class="theme-grid">
      <button type="button" class="theme-choice" data-theme="ocean"><span class="theme-dot" style="background:#18bdd0"></span>Ocean</button>
      <button type="button" class="theme-choice" data-theme="midnight"><span class="theme-dot" style="background:#6b69ed"></span>Midnight</button>
      <button type="button" class="theme-choice" data-theme="emerald"><span class="theme-dot" style="background:#16c48a"></span>Emerald</button>
      <button type="button" class="theme-choice" data-theme="purple-ai"><span class="theme-dot" style="background:#9058ff"></span>Purple AI</button>
      <button type="button" class="theme-choice" data-theme="sunset"><span class="theme-dot" style="background:#ff711e"></span>Sunset</button>
      <button type="button" class="theme-choice" data-theme="cyber"><span class="theme-dot" style="background:#14c9e5"></span>Cyber</button>
      <button type="button" class="theme-choice" data-theme="minimal"><span class="theme-dot" style="background:#8090a5"></span>Minimal</button>
      <button type="button" class="theme-choice" data-theme="rose"><span class="theme-dot" style="background:#ed3b82"></span>Rose</button>
      <button type="button" class="theme-choice" data-theme="forest"><span class="theme-dot" style="background:#0a9d68"></span>Forest</button>
      <button type="button" class="theme-choice" data-theme="royal"><span class="theme-dot" style="background:#7044e5"></span>Royal</button>
      <button type="button" class="theme-choice" data-theme="edu-blue"><span class="theme-dot" style="background:#2867dd"></span>Edu Blue</button>
      <button type="button" class="theme-choice active" data-theme="neon"><span class="theme-dot" style="background:#16d453"></span>Neon</button>
    </div>

    <span class="customizer-label">💡 Appearance</span>
    <div class="setting-row">
      <span>Light Mode</span>
      <button type="button" class="switch" data-setting="light" aria-label="Toggle light mode"><i></i></button>
    </div>
    <div class="setting-row">
      <span>Animated Background Blobs</span>
      <button type="button" class="switch on" aria-label="Toggle animated background blobs"><i></i></button>
    </div>
    <div class="setting-row">
      <span>3D Brand Logo Spin</span>
      <button type="button" class="switch on" aria-label="Toggle 3D brand logo spin"><i></i></button>
    </div>
    <div class="setting-row">
      <span>Floating Orbs</span>
      <button type="button" class="switch on" aria-label="Toggle floating orbs"><i></i></button>
    </div>
  `;

  document.body.appendChild(panel);

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'customize-trigger ai-bot-trigger';
  trigger.textContent = '✦ AI Bot';
  trigger.setAttribute('aria-label', 'Open AI assistant');
  trigger.onclick = () => panel.classList.toggle('open');
  document.body.appendChild(trigger);

  const customizeTrigger = document.createElement('button');
  customizeTrigger.type = 'button';
  customizeTrigger.className = 'customize-trigger customize-settings-trigger';
  customizeTrigger.textContent = '☷ Customize';
  customizeTrigger.setAttribute('aria-label', 'Open StudyHub customization');
  customizeTrigger.onclick = () => panel.classList.toggle('open');
  document.body.appendChild(customizeTrigger);

  panel.querySelector('.customizer-close').onclick = () => panel.classList.remove('open');

  panel.querySelectorAll('.assistant-chip').forEach(button => {
    button.onclick = () => {
      const chat = panel.querySelector('.assistant-area');
      const input = panel.querySelector('.assistant-input-row input');
      if (input) input.value = button.textContent;
      if (chat) {
        const bubble = document.createElement('div');
        bubble.className = 'assistant-bubble user';
        bubble.textContent = button.textContent;
        chat.insertBefore(bubble, chat.querySelector('.assistant-suggestions'));
      }
    };
  });

  const sendButton = panel.querySelector('.assistant-send');
  const sendInput = panel.querySelector('.assistant-input-row input');
  sendButton.onclick = () => {
    const value = (sendInput?.value || '').trim();
    if (!value) return;
    const chat = panel.querySelector('.assistant-area');
    const bubble = document.createElement('div');
    bubble.className = 'assistant-bubble user';
    bubble.textContent = value;
    chat.insertBefore(bubble, chat.querySelector('.assistant-suggestions'));
    const reply = document.createElement('div');
    reply.className = 'assistant-bubble bot';
    reply.textContent = 'Great question. Start with the core concept, then connect it to one real example for revision and viva practice.';
    chat.insertBefore(reply, chat.querySelector('.assistant-suggestions'));
    if (sendInput) sendInput.value = '';
  };

  panel.querySelectorAll('.theme-choice').forEach(button => {
    button.onclick = () => {
      panel.querySelectorAll('.theme-choice').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      const theme = button.dataset.theme;
      const themeMap = {
        ocean: '#18bdd0', midnight: '#6b69ed', emerald: '#16c48a', 'purple-ai': '#9058ff', sunset: '#ff711e', cyber: '#14c9e5', minimal: '#8090a5', rose: '#ed3b82', forest: '#0a9d68', royal: '#7044e5', 'edu-blue': '#2867dd', neon: '#16d453'
      };
      document.documentElement.style.setProperty('--coral', themeMap[theme] || '#16d453');
      localStorage.setItem('studyHubAccent', themeMap[theme] || '#16d453');
    };
  });

  const randomThemeButton = panel.querySelector('.random-theme-button');
  if (randomThemeButton) {
    randomThemeButton.onclick = () => {
      const colors = ['#18bdd0', '#6b69ed', '#16c48a', '#9058ff', '#ff711e', '#14c9e5', '#ed3b82', '#0a9d68', '#2867dd', '#16d453'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      document.documentElement.style.setProperty('--coral', color);
      document.documentElement.style.setProperty('--study-accent', color);
      localStorage.setItem('studyHubAccent', color);
      localStorage.setItem('studyHubBrandAccent', color);
      notify('Random theme color applied');
    };
  }

  const lightSwitch = panel.querySelector('[data-setting="light"]');
  lightSwitch.onclick = () => {
    const enabled = !document.body.classList.contains('light-mode');
    localStorage.setItem('studyHubLightMode', String(enabled));
    applyThemeState();
  };

  applyThemeState();
}

function initModalDismiss() {
  const modalRoot = document.getElementById('modalRoot');
  if (modalRoot) {
    modalRoot.addEventListener('mousedown', event => {
      if (event.target.classList.contains('modal-backdrop')) closeModal();
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeModal();
  });
}

function init() {
  const brandLabel = document.querySelector('.brand > span');
  if (brandLabel) brandLabel.outerHTML = '<span class="brand-study">STUDY</span><span class="brand-hub">HUB</span>';
  bindSidebar();
  initModalDismiss();
  initAuth();
  loadReferenceTheme();
  buildCustomizer();
  initThemeToggle();
  setView('dashboard');
}

document.addEventListener('DOMContentLoaded', init);
