const pastBooks = [
  { title: 'Lessons in Chemistry', author: 'Bonnie Garmus', month: 'Apr 2026', color: '#c06b82' },
  { title: 'Tomorrow, and Tomorrow, and Tomorrow', author: 'Gabrielle Zevin', month: 'Mar 2026', color: '#4a7fd4' },
  { title: 'Demon Copperhead', author: 'Barbara Kingsolver', month: 'Feb 2026', color: '#52b788' },
  { title: 'Fourth Wing', author: 'Rebecca Yarros', month: 'Jan 2026', color: '#e76f51' },
  { title: 'The Women', author: 'Kristin Hannah', month: 'Dec 2025', color: '#8b5e3c' },
  { title: 'James', author: 'Percival Everett', month: 'Nov 2025', color: '#6a4c93' },
  { title: 'All Fours', author: 'Miranda July', month: 'Oct 2025', color: '#2a9d8f' },
  { title: 'Intermezzo', author: 'Sally Rooney', month: 'Sep 2025', color: '#b5830d' },
];

function renderPastBooks() {
  const grid = document.getElementById('pastBooksGrid');
  if (!grid) return;
  grid.innerHTML = pastBooks
    .map(
      (b) => `
    <div class="past-book-card" tabindex="0" aria-label="${b.title} by ${b.author}">
      <div class="past-book-cover" style="background: linear-gradient(150deg, ${b.color}cc, ${b.color});">
        <span>${b.title}</span>
      </div>
      <div class="past-book-info">
        <div class="past-book-title">${b.title}</div>
        <div class="past-book-author">${b.author}</div>
        <div class="past-book-month">${b.month}</div>
      </div>
    </div>`
    )
    .join('');
}

function initNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => {
            const active = a.getAttribute('href') === `#${entry.target.id}`;
            a.classList.toggle('active', active);
          });
        }
      });
    },
    { threshold: 0.4 }
  );
  sections.forEach((s) => observer.observe(s));
}

function initForm() {
  const form = document.getElementById('joinForm');
  const note = document.getElementById('formNote');
  if (!form || !note) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (form.name.value || '').trim();
    note.textContent = `Thanks${name ? ', ' + name : ''}! We\'ll be in touch soon. Happy reading! 📚`;
    form.reset();
    setTimeout(() => { note.textContent = ''; }, 7000);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderPastBooks();
  initNav();
  initScrollSpy();
  initForm();
});
