const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Navegação compacta para celular.
const menuButton = $('.menu-toggle');
const nav = $('.main-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('is-open', !isOpen);
});
$$('.main-nav a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

// A vitrine interativa alterna entre os ambientes conceituais por perfil.
// Cada aba mostra UM celular por vez; as abas Professor e Escola também
// revelam o painel de notebook correspondente.
const experiences = {
  student: {
    label: 'NO CENTRO DA JORNADA',
    title: 'Protagonismo com direção.',
    text: 'Uma visão acolhedora do dia: atividades, próximos compromissos, progresso e vida escolar no mesmo espaço.',
    bullets: ['Saber o que vem a seguir', 'Encontrar suas atividades', 'Sentir-se parte da comunidade'],
    float: 'A aprendizagem no centro.',
    phone: 'student',
    laptop: null,
  },
  family: {
    label: 'A FAMÍLIA COMO PARCEIRA',
    title: 'Acompanhar é estar por perto.',
    text: 'Uma prévia de como recados e marcos da jornada podem chegar às famílias com mais contexto e continuidade.',
    bullets: ['Acompanhar a jornada escolar', 'Encontrar comunicados com clareza', 'Apoiar sem invadir o espaço do estudante'],
    float: 'Presença, sem perder o vínculo.',
    phone: 'family',
    laptop: null,
  },
  teacher: {
    label: 'MAIS ESPAÇO PARA ENSINAR',
    title: 'Turmas, atividades e agenda organizadas.',
    text: 'Turmas, entregas e agenda organizadas numa visão concebida para ajudar o professor a priorizar o que pede atenção.',
    bullets: ['Ver entregas e correções', 'Organizar a rotina das turmas', 'Manter a comunidade em diálogo'],
    float: 'Menos ruído. Mais intenção.',
    phone: 'teacher',
    laptop: null,
  },
  school: {
    label: 'A ESCOLA NO CENTRO DA GESTÃO',
    title: 'Mais visibilidade para a gestão escolar.',
    text: 'Uma prévia conceitual do ambiente institucional: pessoas, estrutura escolar, comunicados e indicadores reunidos.',
    bullets: ['Organizar a estrutura da escola', 'Comunicar com a comunidade', 'Acompanhar informações em contexto'],
    float: 'Gestão conectada à comunidade.',
    phone: 'school',
    laptop: 'laptopSchool',
  },
};

const tabs = $$('.experience-tab');
const phoneCards = $$('.phone-preview-card');

function selectExperience(key) {
  const experience = experiences[key];
  if (!experience) return;

  tabs.forEach((tab) => {
    const selected = tab.dataset.view === key;
    tab.classList.toggle('is-active', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.setAttribute('tabindex', selected ? '0' : '-1');
  });

  $('#demoLabel').textContent = experience.label;
  $('#demoTitle').textContent = experience.title;
  $('#demoText').textContent = experience.text;
  $('#demoBullets').innerHTML = experience.bullets
    .map((item) => `<li><span aria-hidden="true">↗</span> ${item}</li>`)
    .join('');
  $('#demoFloatText').textContent = experience.float;

  // Um celular por vez
  phoneCards.forEach((card) => {
    card.hidden = card.dataset.view !== experience.phone;
  });

  // Notebook sob demanda (apenas Professor e Escola)
  $$('.device-laptop').forEach((device) => {
    device.hidden = device.id !== experience.laptop;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectExperience(tab.dataset.view));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    tabs[next].focus();
    selectExperience(tabs[next].dataset.view);
  });
});

// Estado inicial consistente, mesmo se o HTML estiver fora de ordem.
selectExperience('student');
//
// === Painel da instituição: abas do notebook da Escola ===
const schoolTabData = {
  turmas: `<div class="school-panel-head"><b>Turmas organizadas</b><span class="school-action">+ Nova turma</span></div><table class="school-table"><thead><tr><th>Código</th><th>Turma</th><th>Período</th><th>Estudantes</th></tr></thead><tbody><tr><td><b>3ºA</b></td><td>3º Ano A</td><td><span class="school-chip">Manhã</span></td><td>32</td></tr><tr><td><b>3ºB</b></td><td>3º Ano B</td><td><span class="school-chip">Manhã</span></td><td>31</td></tr><tr><td><b>2ºA</b></td><td>2º Ano A</td><td><span class="school-chip chip-teal">Tarde</span></td><td>34</td></tr><tr><td><b>2ºB</b></td><td>2º Ano B</td><td><span class="school-chip chip-teal">Tarde</span></td><td>30</td></tr></tbody></table>`,
  disciplinas: `<div class="school-panel-head"><b>Disciplinas do período</b><span class="school-action">+ Nova</span></div><table class="school-table"><thead><tr><th>Disciplina</th><th>Código</th><th>Professor(a)</th></tr></thead><tbody><tr><td><b>Matemática</b></td><td>MAT3</td><td>Carlos Lima</td></tr><tr><td><b>Física</b></td><td>FIS3</td><td>Marta Reis</td></tr><tr><td><b>Português</b></td><td>POR3</td><td>Helena Cruz</td></tr><tr><td><b>Biologia</b></td><td>BIO3</td><td>Paulo Mota</td></tr><tr><td><b>História</b></td><td>HIS3</td><td>Rita Lopes</td></tr></tbody></table>`,
  matriculas: `<div class="school-panel-head"><b>Matrículas autorizadas</b><span class="school-action">Importar planilha ↗</span></div><table class="school-table"><thead><tr><th>Matrícula</th><th>Estudante</th><th>Turma</th><th>Situação</th></tr></thead><tbody><tr><td>2024-0124</td><td>Ana Souza</td><td>3ºB</td><td><span class="school-chip chip-ok">Ativa</span></td></tr><tr><td>2024-0125</td><td>Bruno Lima</td><td>3ºA</td><td><span class="school-chip chip-ok">Ativa</span></td></tr><tr><td>2024-0126</td><td>Clara Mendes</td><td>3ºB</td><td><span class="school-chip chip-ok">Ativa</span></td></tr><tr><td>2024-0127</td><td>Davi Rocha</td><td>2ºA</td><td><span class="school-chip chip-ok">Ativa</span></td></tr></tbody></table>`,
  moderacao: `<div class="school-panel-head"><b>Denúncias recebidas</b><span class="school-chip chip-wn">2 pendentes</span></div><div class="school-report"><div class="school-report-body"><b>Post #15 · "conteúdo sob análise"</b><small>3 denúncias · Assédio · @clara.m, @davi.r, @eva.m</small></div><div class="school-report-actions"><span class="school-action danger">Remover</span><span class="school-action">Manter</span></div></div><div class="school-report"><div class="school-report-body"><b>Post #4 · "Como vocês explicam..."</b><small>1 denúncia · Spam · @eva.m</small></div><div class="school-report-actions"><span class="school-action danger">Remover</span><span class="school-action">Manter</span></div></div>`,
  permissoes: `<div class="school-panel-head"><b>Permissões por perfil</b><span class="school-action">Editar</span></div><table class="school-table"><thead><tr><th>Perfil</th><th>Acesso</th><th>Publica</th><th>Entradas</th></tr></thead><tbody><tr><td><b>Estudante</b></td><td>Própria turma</td><td>Feed</td><td>—</td></tr><tr><td><b>Professor</b></td><td>Suas turmas</td><td>Atividades</td><td>—</td></tr><tr><td><b>Responsável</b></td><td>Vinculados</td><td>—</td><td>Habilitável</td></tr><tr><td><b>Gestão</b></td><td>Escola</td><td>Comunicados</td><td>Sim</td></tr></tbody></table>`
};

const schoolTabs = $$('.school-tab');
const schoolPanel = $('#schoolPanel');

function renderSchoolTab(key) {
  schoolTabs.forEach((t) => {
    const on = t.dataset.schoolTab === key;
    t.classList.toggle('is-active', on);
    t.setAttribute('aria-selected', String(on));
  });
  if (schoolPanel) schoolPanel.innerHTML = schoolTabData[key] || '';
}
schoolTabs.forEach((t) => t.addEventListener('click', () => renderSchoolTab(t.dataset.schoolTab)));
if (schoolPanel) renderSchoolTab('turmas');
// A prévia docente alterna de fato entre correções e agenda demonstrativa.
const teacherActivityPanel = $('#teacherPanelTitle')?.closest('.laptop-panel');
const submissionsMarkup = `<div class="panel-heading"><b id="teacherPanelTitle">Entregas recentes</b><button id="teacherPanelToggle" type="button">Ver agenda ↗</button></div><div class="submission"><span class="student-avatar-small">A</span><div><b>Ana Souza</b><small>Lista de funções · 3º B</small></div><span class="status-chip">Para corrigir</span></div><div class="submission"><span class="student-avatar-small coral">B</span><div><b>Bruno Lima</b><small>Relatório de laboratório · 3º A</small></div><span class="status-chip waiting">Aguardando</span></div><div class="submission"><span class="student-avatar-small blue">C</span><div><b>Clara Mendes</b><small>Resenha crítica · 3º B</small></div><span class="status-chip done">Corrigida</span></div>`;
const scheduleMarkup = `<div class="panel-heading"><b id="teacherPanelTitle">Agenda da semana</b><button id="teacherPanelToggle" type="button" aria-pressed="true">Ver entregas ↗</button></div><div class="schedule-item"><i></i><div><b>Matemática · 3º B</b><small>09:40 · Sala 12</small></div></div><div class="schedule-item teal-line"><i></i><div><b>Plantão de dúvidas</b><small>14:00 · Connect</small></div></div><div class="schedule-item lime-line"><i></i><div><b>Planejamento semanal</b><small>Amanhã · 08:00</small></div></div>`;
teacherActivityPanel?.addEventListener('click', (event) => {
  if (!event.target.closest('#teacherPanelToggle')) return;
  const showingSchedule = $('#teacherPanelTitle').dataset.mode === 'schedule';
  teacherActivityPanel.innerHTML = showingSchedule ? submissionsMarkup : scheduleMarkup;
  $('#teacherPanelTitle').dataset.mode = showingSchedule ? 'submissions' : 'schedule';
  $('#teacherPanelToggle').setAttribute('aria-pressed', String(!showingSchedule));
});

// Animação discreta de entrada.
const revealItems = $$('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Barra de progresso de leitura.
const progressBar = $('#scrollProgress');
let scrollScheduled = false;
function updateScrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
  progressBar.style.width = `${progress}%`;
  scrollScheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scrollScheduled) {
    window.requestAnimationFrame(updateScrollProgress);
    scrollScheduled = true;
  }
}, { passive: true });
updateScrollProgress();

// Perguntas no acordeão: uma resposta aberta por vez.
$$('.faq-list details').forEach((detail) => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    $$('.faq-list details').forEach((other) => {
      if (other !== detail) other.open = false;
    });
  });
});

// O formulário monta uma mensagem revisável no WhatsApp.
const form = $('#contactForm');
const error = $('#formError');
const whatsappNumber = '5575999120261';
form?.addEventListener('input', () => { error.textContent = ''; });
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  error.textContent = '';
  if (!form.reportValidity()) {
    error.textContent = 'Confira seu nome, e-mail e autorização para preparar a mensagem.';
    return;
  }
  const data = new FormData(form);
  const lines = [
    'Olá! Quero conhecer o projeto NEWCLASS.',
    '',
    `Nome: ${String(data.get('nome') || '').trim()}`,
    `E-mail: ${String(data.get('email') || '').trim()}`,
    `Instituição: ${String(data.get('instituicao') || '').trim() || 'Não informado'}`,
    `Perfil: ${String(data.get('perfil') || '').trim() || 'Não informado'}`,
    '',
    `O que gostaria de tornar mais simples: ${String(data.get('desafio') || '').trim() || 'Quero conhecer a proposta.'}`,
  ];
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
});

$('#year').textContent = new Date().getFullYear();