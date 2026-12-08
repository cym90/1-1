// ===== 설정값 (README에도 같은 값을 적어 두세요) =====
const GITHUB_USERNAME = 'your-github-id'; // TODO: 본인 GitHub 아이디로 변경
const SCROLL_TOP_THRESHOLD = 300; // 맨 위로 버튼이 나타나는 스크롤 값(px)
const NAV_SCROLL_THRESHOLD = 60; // 네비게이션 배경이 바뀌는 스크롤 값(px)
const REVEAL_THRESHOLD = 0.2; // Intersection Observer 임계값

// ===== 요소 선택 =====
const header = document.querySelector('.site-header');
const navMenu = document.querySelector('#nav-menu');
const navToggle = document.querySelector('#nav-toggle');
const themeToggle = document.querySelector('#theme-toggle');
const scrollTopBtn = document.querySelector('#scroll-top');
const projectBox = document.querySelector('#project-status');
const form = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');

// ===== 1. 다크 모드: 클릭 → 테마 상태 변경 → 화면 스타일 변경 =====
const themeState = { theme: 'light' };

const renderTheme = () => {
  const { theme } = themeState;
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.textContent = isDark ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

const setTheme = (theme) => {
  themeState.theme = theme;
  localStorage.setItem('theme', theme);
  renderTheme();
};

// 저장된 설정 → 없으면 시스템 설정(prefers-color-scheme) → 없으면 라이트
const savedTheme = localStorage.getItem('theme');
themeState.theme = savedTheme ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
renderTheme();

themeToggle.addEventListener('click', () => {
  setTheme(themeState.theme === 'dark' ? 'light' : 'dark');
});

// ===== 햄버거 메뉴 =====
const setMenu = (isOpen) => {
  navMenu.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

navToggle.addEventListener('click', () => {
  setMenu(!navMenu.classList.contains('active'));
});

// 메뉴 항목을 누르면 메뉴를 닫는다 (이동은 CSS scroll-behavior: smooth)
navMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

// ===== 스크롤: 네비게이션 배경 + 맨 위로 버튼 =====
const handleScroll = () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y >= NAV_SCROLL_THRESHOLD);
  scrollTopBtn.classList.toggle('show', y >= SCROLL_TOP_THRESHOLD);
};

window.addEventListener('scroll', handleScroll);
handleScroll();

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 스크롤 애니메이션 =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('visible');
    revealObserver.unobserve(target);
  });
}, { threshold: REVEAL_THRESHOLD });

document.querySelectorAll('main section').forEach((section) => {
  section.classList.add('reveal');
  revealObserver.observe(section);
});

// ===== 2. GitHub API: 요청 → 로딩/성공/에러/빈 상태 변경 → 화면 렌더링 =====
const projectState = { status: 'loading', repos: [] };

// 외부 데이터를 innerHTML에 넣기 전에 특수문자를 안전하게 바꾼다
const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[ch]);

const createCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="card">
    <h3><a href="${escapeHtml(html_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)}</a></h3>
    <p>${escapeHtml(description ?? '설명이 없습니다.')}</p>
    <p class="meta"><span>${escapeHtml(language ?? '언어 정보 없음')}</span><span>★ ${stargazers_count}</span></p>
  </article>`;

const renderProjects = () => {
  const { status, repos } = projectState;

  if (status === 'loading') {
    projectBox.innerHTML = '<p class="status"><span class="spinner" aria-hidden="true"></span>로딩 중...</p>';
  } else if (status === 'error') {
    projectBox.innerHTML = `
      <div class="status">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button class="btn btn-primary retry-btn" type="button">다시 시도</button>
      </div>`;
  } else if (status === 'empty') {
    projectBox.innerHTML = '<p class="status">표시할 프로젝트가 없습니다.</p>';
  } else {
    projectBox.innerHTML = `<div class="project-grid">${repos.map(createCard).join('')}</div>`;
  }
};

const setProjectState = (next) => {
  Object.assign(projectState, next);
  renderProjects();
};

const loadProjects = async () => {
  setProjectState({ status: 'loading', repos: [] });
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`);
    // fetch는 403, 404여도 예외를 던지지 않으므로 직접 확인한다 (레이트 리밋도 여기서 걸림)
    if (!response.ok) throw new Error(`요청 실패: ${response.status}`);
    const data = await response.json();
    const repos = data.filter((repo) => !repo.fork); // 포크한 저장소는 제외
    setProjectState({ status: repos.length > 0 ? 'success' : 'empty', repos });
  } catch (error) {
    console.error(error);
    setProjectState({ status: 'error', repos: [] });
  }
};

// 버튼은 렌더링할 때마다 새로 만들어지므로 이벤트 위임을 사용한다
projectBox.addEventListener('click', (event) => {
  if (event.target.closest('.retry-btn')) loadProjects();
});

loadProjects();

// ===== 3. 문의 폼: 입력 → 유효성 상태 변경 → 에러 메시지 표시/숨김 =====
const validators = {
  name: (value) => (value.trim() ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value.trim()) return '이메일을 입력해 주세요.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : '이메일 형식이 올바르지 않습니다. 예: name@example.com';
  },
  message: (value) => (value.trim() ? '' : '메시지를 입력해 주세요.'),
};

const validateField = (field) => {
  const errorMessage = validators[field.name](field.value);
  document.querySelector(`#${field.id}-error`).textContent = errorMessage;
  field.classList.toggle('invalid', Boolean(errorMessage));
  field.setAttribute('aria-invalid', String(Boolean(errorMessage)));
  return !errorMessage;
};

const fields = form.querySelectorAll('input, textarea');

fields.forEach((field) => {
  field.addEventListener('input', () => {
    formSuccess.hidden = true;
    // 에러가 표시된 필드는 고치는 즉시 다시 검사한다
    if (field.classList.contains('invalid')) validateField(field);
  });
  field.addEventListener('blur', () => validateField(field));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const results = [...fields].map(validateField); // 모든 필드를 검사해 에러를 한 번에 표시
  const firstInvalid = [...fields].find((field) => field.classList.contains('invalid'));

  if (results.every(Boolean)) {
    formSuccess.hidden = false;
    form.reset();
  } else {
    formSuccess.hidden = true;
    firstInvalid.focus();
  }
});

// ===== 푸터 연도 =====
document.querySelector('#year').textContent = new Date().getFullYear();
