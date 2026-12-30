const collabKey = 'studyHubCollab';
const collabState = JSON.parse(localStorage.getItem(collabKey) || 'null') || {
  joined: [],
  posts: 12,
  kudos: 3,
  streak: 7
};

function saveCollab() {
  localStorage.setItem(collabKey, JSON.stringify(collabState));
}

function renderGroups() {
  const app = document.getElementById('app');
  if (!app) return;

  document.getElementById('pageTitle').textContent = 'Study groups';
  document.querySelectorAll('.nav-link[data-view]').forEach(button => {
    button.classList.toggle('active', button.dataset.view === 'groups');
  });

  const groups = [
    { id: 'dbms', name: 'DBMS exam sprint', members: 18, topic: 'Normalization, SQL and past papers', color: 'coral', next: 'Today · 7:00 PM' },
    { id: 'web', name: 'Web dev builders', members: 24, topic: 'PHP projects, code reviews and debugging', color: 'mint', next: 'Tomorrow · 5:30 PM' },
    { id: 'focus', name: 'Quiet focus room', members: 41, topic: 'Shared Pomodoro sessions and gentle accountability', color: 'violet', next: 'Live now' }
  ];

  app.innerHTML = `
    <section class="page-intro">
      <div><p class="eyebrow">LEARN TOGETHER</p><h1>Find your people.</h1><p>Study alongside classmates who share your goals, pace and course.</p></div>
      <button class="primary" id="createGroup">＋ Create a group</button>
    </section>
    <section class="accountability-banner">
      <div class="banner-orbit">◎</div>
      <div><strong>Accountability works better together.</strong><p>Choose a group, make a small commitment, and let your peers help you keep it.</p></div>
      <button class="secondary" id="startChallenge">Start a challenge</button>
    </section>
    <div class="section-head">
      <div><p class="eyebrow">RECOMMENDED FOR YOU</p><h2>Study groups</h2></div>
      <span class="score-pill">${collabState.joined.length} joined</span>
    </div>
    <div class="group-grid">
      ${groups.map(group => {
        const joined = collabState.joined.includes(group.id);
        return `
          <article class="group-card">
            <div class="group-card-top">
              <span class="group-avatar ${group.color}">${group.name[0]}</span>
              <span class="group-live">${group.next}</span>
            </div>
            <h3>${group.name}</h3>
            <p>${group.topic}</p>
            <footer>
              <span>${group.members} students</span>
              <button class="${joined ? 'joined-button' : 'outline-button'}" data-join-group="${group.id}">${joined ? 'Joined ✓' : 'Join group'}</button>
            </footer>
          </article>
        `;
      }).join('')}
    </div>
  `;

  document.getElementById('createGroup').onclick = () => notify('Group creation is ready for your next class');
  document.getElementById('startChallenge').onclick = () => notify('7-day focus challenge started');

  document.querySelectorAll('[data-join-group]').forEach(button => {
    button.onclick = () => {
      const id = button.dataset.joinGroup;
      if (collabState.joined.includes(id)) {
        collabState.joined = collabState.joined.filter(item => item !== id);
      } else {
        collabState.joined.push(id);
      }
      saveCollab();
      renderGroups();
      notify(collabState.joined.includes(id) ? 'You joined the study group' : 'You left the study group');
    };
  });
}

function renderCommunity() {
  const app = document.getElementById('app');
  if (!app) return;
  document.getElementById('pageTitle').textContent = 'Community';
  document.querySelectorAll('.nav-link[data-view]').forEach(button => {
    button.classList.toggle('active', button.dataset.view === 'community');
  });

  app.innerHTML = `
    <section class="page-intro">
      <div><p class="eyebrow">PEER SUPPORT</p><h1>Learn out loud.</h1><p>Ask questions, share a breakthrough, and make the work feel less solitary.</p></div>
      <button class="primary" id="newPost">＋ Share something</button>
    </section>
    <div class="community-layout">
      <section class="feed-card">
        <div class="feed-tabs"><button class="active">For you</button><button>Following</button><button>Unanswered</button></div>
        <article class="post">
          <div class="post-author">
            <span class="post-avatar mint">TS</span>
            <div><strong>Tatiana Singh</strong><small>DBMS exam sprint · 18 min ago</small></div>
            <span class="post-more">•••</span>
          </div>
          <p>Finally understood why 3NF is different from BCNF. The “every determinant is a candidate key” rule made it click for me.</p>
          <div class="post-actions"><button data-kudos>♡ ${collabState.kudos}</button><button>◇ 4 replies</button><button>↗ Share</button></div>
        </article>
        <article class="post">
          <div class="post-author">
            <span class="post-avatar coral">NL</span>
            <div><strong>Nivlek Lee</strong><small>Web dev builders · 1 hr ago</small></div>
            <span class="post-more">•••</span>
          </div>
          <p>Does anyone have a simple example of PHP sessions with a login form? I understand the theory but my redirect keeps looping.</p>
          <div class="post-actions"><button>♡ 2</button><button>◇ Reply</button><button>↗ Share</button></div>
        </article>
      </section>
      <aside class="community-side">
        <section class="panel streak-panel">
          <div class="streak-number">${collabState.streak}</div>
          <div><strong>day study streak</strong><p>Three more days to beat your best.</p></div>
          <div class="streak-week"><i> M </i><i> T </i><i> W </i><i> T </i><i> F </i><i> S </i><i> S </i></div>
        </section>
        <section class="panel">
          <p class="eyebrow">YOUR CIRCLE</p>
          <h2>Small wins this week</h2>
          <div class="circle-row"><span class="post-avatar mint">TS</span><span class="post-avatar coral">NL</span><span class="post-avatar violet">AR</span><span class="post-avatar blue">SD</span></div>
        </section>
      </aside>
    </div>
  `;

  document.getElementById('newPost').onclick = () => notify('Your community post is ready to publish');
  const kudosButton = document.querySelector('[data-kudos]');
  if (kudosButton) {
    kudosButton.onclick = () => {
      collabState.kudos += 1;
      saveCollab();
      renderCommunity();
      notify('You sent a little encouragement');
    };
  }
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-view]');
  if (!target) return;
  const view = target.dataset.view;
  if (view === 'groups') renderGroups();
  if (view === 'community') renderCommunity();
});
