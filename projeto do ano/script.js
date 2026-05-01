/* ===== PLACE DATA ===== */
const places = {
  ibirapuera: {
    name: 'Parque Ibirapuera',
    cat: 'Parque · Lazer ao ar livre',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Parque_Ibirapuera_-_S%C3%A3o_Paulo%2C_Brazil.jpg/800px-Parque_Ibirapuera_-_S%C3%A3o_Paulo%2C_Brazil.jpg',
    imgAlt: 'Parque Ibirapuera com lago e áreas verdes',
    rating: '4.8',
    ratingCount: '294.042 avaliações',
    isOpen: true,
    desc: 'O maior parque da cidade, com museus, ciclovias, espelhos d\'água e espaços de lazer. Considerado o Central Park de São Paulo, é completamente acessível para pessoas com qualquer tipo de necessidade.',
    hours: '05h–23h',
    price: 'Gratuito',
    neighborhood: 'Vila Mariana',
    metro: 'Ana Rosa · 700m',
    address: 'Av. Pedro Álvares Cabral, s/n · Vila Mariana · São Paulo',
    mapsUrl: 'https://maps.google.com/?q=Parque+Ibirapuera+Sao+Paulo',
    accBar: '4 RECURSOS ♿',
    acc: [
      { icon: '♿', text: 'Rampa de acesso em todas as entradas' },
      { icon: '🚻', text: 'Banheiros adaptados em vários pontos' },
      { icon: '🎧', text: 'Audiodescrição nos museus internos' },
      { icon: '🧠', text: 'Espaços tranquilos neurodiverso friendly' }
    ]
  },
  masp: {
    name: 'MASP',
    cat: 'Museu · Arte & Cultura',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/S%C3%A3o_Paulo_-_MASP.jpg/800px-S%C3%A3o_Paulo_-_MASP.jpg',
    imgAlt: 'Fachada brutalista do MASP na Avenida Paulista',
    rating: '4.7',
    ratingCount: '110.967 avaliações',
    isOpen: true,
    desc: 'Ícone da arquitetura brutalista na Avenida Paulista. O MASP possui acervo com obras de Rembrandt, Monet, Picasso e artistas brasileiros. Oferece programação com intérprete de Libras e audiodescrição nas terças-feiras gratuitas.',
    hours: '10h–21h',
    price: 'R$ 60 · Ter gratuito',
    neighborhood: 'Bela Vista',
    metro: 'Brigadeiro · 200m',
    address: 'Av. Paulista, 1578 · Bela Vista · São Paulo',
    mapsUrl: 'https://maps.google.com/?q=MASP+Av+Paulista+Sao+Paulo',
    accBar: '4 RECURSOS ♿',
    acc: [
      { icon: '♿', text: 'Rampa e elevador para todos os andares' },
      { icon: '🚻', text: 'Banheiros adaptados no subsolo e terraço' },
      { icon: '🤟', text: 'Intérprete de Libras às terças' },
      { icon: '🎧', text: 'Audiodescrição disponível nas visitas guiadas' }
    ]
  },
  sesc: {
    name: 'SESC Avenida Paulista',
    cat: 'Cultural · Entretenimento',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/SESC_Paulista_-_Terraco.jpg/800px-SESC_Paulista_-_Terraco.jpg',
    imgAlt: 'Terraço do SESC Paulista com vista panorâmica da cidade',
    rating: '4.8',
    ratingCount: '33.322 avaliações',
    isOpen: true,
    desc: 'O novo SESC Paulista tem um terraço com vista 360° da cidade, teatro, cinema, restaurante, exposições e programação cultural diversa. Ambiente completamente acessível e inclusive em todos os ambientes.',
    hours: '10h–21h30',
    price: 'Entrada gratuita',
    neighborhood: 'Bela Vista',
    metro: 'Brigadeiro · 50m',
    address: 'Av. Paulista, 119 · Bela Vista · São Paulo',
    mapsUrl: 'https://maps.google.com/?q=SESC+Avenida+Paulista+Sao+Paulo',
    accBar: '5 RECURSOS ♿',
    acc: [
      { icon: '♿', text: 'Acesso total com rampas e elevadores' },
      { icon: '🚻', text: 'Banheiros adaptados em todos os andares' },
      { icon: '🤟', text: 'Intérprete de Libras em espetáculos' },
      { icon: '🎧', text: 'Audiodescrição em mostras e cinema' },
      { icon: '🧠', text: 'Sessões com adaptações neurodiversidade' }
    ]
  },
  pinacoteca: {
    name: 'Pinacoteca de SP',
    cat: 'Museu · Arte Brasileira',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Pinacoteca_do_Estado_de_Sao_Paulo_%28front%29.jpg/800px-Pinacoteca_do_Estado_de_Sao_Paulo_%28front%29.jpg',
    imgAlt: 'Fachada histórica da Pinacoteca do Estado de São Paulo',
    rating: '4.8',
    ratingCount: '40.525 avaliações',
    isOpen: true,
    desc: 'O museu de arte mais antigo de São Paulo, com acervo de arte brasileira dos séculos XIX ao XXI. Os jardins são lindos e a estrutura de acessibilidade é exemplar, referência no estado.',
    hours: '10h–18h',
    price: 'R$ 25 · Sáb gratuito',
    neighborhood: 'Luz',
    metro: 'Luz · 100m',
    address: 'Praça da Luz, 2 · Luz · São Paulo',
    mapsUrl: 'https://maps.google.com/?q=Pinacoteca+Sao+Paulo',
    accBar: '4 RECURSOS ♿',
    acc: [
      { icon: '♿', text: 'Rampas, elevadores e piso tátil completo' },
      { icon: '🚻', text: 'Banheiros adaptados no térreo e 1º andar' },
      { icon: '🤟', text: 'Visitas guiadas em Libras sob agendamento' },
      { icon: '🎧', text: 'Audiodescrição em toda a coleção permanente' }
    ]
  },
  villalobos: {
    name: 'Parque Villa-Lobos',
    cat: 'Parque · Esporte & Lazer',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Parque_villa_lobos.jpg/800px-Parque_villa_lobos.jpg',
    imgAlt: 'Área verde do Parque Villa-Lobos com pessoas fazendo atividades',
    rating: '4.6',
    ratingCount: '113.395 avaliações',
    isOpen: true,
    desc: 'Um dos maiores parques urbanos de SP com academia ao ar livre, quadras esportivas, pistas de caminhada, biblioteca e a maior roda-gigante da América Latina. Ambiente tranquilo e acessível.',
    hours: '05h30–19h',
    price: 'Gratuito',
    neighborhood: 'Alto de Pinheiros',
    metro: 'Pinheiros · 2km',
    address: 'Av. Prof. Fonseca Rodrigues, 2001 · Alto de Pinheiros · SP',
    mapsUrl: 'https://maps.google.com/?q=Parque+Villa+Lobos+Sao+Paulo',
    accBar: '3 RECURSOS ♿',
    acc: [
      { icon: '♿', text: 'Pistas de caminhada e rampas nas entradas' },
      { icon: '🚻', text: 'Banheiros adaptados em vários pontos do parque' },
      { icon: '🧠', text: 'Ambiente calmo e espaçoso, ideal para neurodiversos' }
    ]
  }
};

/* ===== MODAL ===== */
function openModalById(id) {
  const p = places[id];
  if (!p) return;
  document.getElementById('modalImg').src = p.img;
  document.getElementById('modalImg').alt = p.imgAlt;
  document.getElementById('modalCat').textContent = p.cat;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalRatingVal').textContent = p.rating + ' · ' + p.ratingCount;
  document.getElementById('modalOpenBadge').textContent = p.isOpen ? '● Aberto agora' : '● Fechado';
  document.getElementById('modalOpenBadge').style.color = p.isOpen ? 'var(--green-ok)' : '#F87171';
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalAccBar').textContent = p.accBar;
  document.getElementById('modalInfoGrid').innerHTML = `
    <div class="modal-info-cell"><div class="mic-label">Horário</div><div class="mic-val">${p.hours}</div></div>
    <div class="modal-info-cell"><div class="mic-label">Entrada</div><div class="mic-val">${p.price}</div></div>
    <div class="modal-info-cell"><div class="mic-label">Bairro</div><div class="mic-val">${p.neighborhood}</div></div>
    <div class="modal-info-cell"><div class="mic-label">Metrô mais próximo</div><div class="mic-val">${p.metro}</div></div>
  `;
  document.getElementById('modalAccGrid').innerHTML = p.acc.map(a =>
    `<div class="modal-acc-item"><div class="mai-icon" aria-hidden="true">${a.icon}</div><div class="mai-text">${a.text}</div></div>`
  ).join('');
  document.getElementById('modalMapsBtn').onclick = () => window.open(p.mapsUrl, '_blank', 'noopener');
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('modal').focus();
}

function closeModal(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModalDirect();
}
function closeModalDirect() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModalDirect(); });

/* ===== FILTERS ===== */
function toggleFilter(btn) {
  const isOn = btn.classList.contains('on');
  btn.classList.toggle('on', !isOn);
  btn.classList.toggle('off', isOn);
  btn.setAttribute('aria-pressed', String(!isOn));
  applyFilters();
}

function applyFilters() {
  const activeFilters = Array.from(document.querySelectorAll('.filter-chip.on'))
    .map(b => b.dataset.filter);
  const cards = document.querySelectorAll('.place-card');
  let visible = 0;
  cards.forEach(card => {
    const tags = card.dataset.tags ? card.dataset.tags.split(' ') : [];
    const show = activeFilters.length === 0 || activeFilters.every(f => tags.includes(f));
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });
  document.getElementById('mapCount').textContent = visible + ' locais encontrados';
}

/* ===== AI SEARCH ===== */
const aiResponses = {
  default: {
    text: 'Aqui estão os melhores locais acessíveis de SP para você! Todos verificados pela nossa comunidade.',
    cards: ['Parque Ibirapuera', 'MASP', 'SESC Avenida Paulista']
  },
  cadeirante: {
    text: 'Para cadeirantes, esses locais têm rampas, elevadores e banheiros adaptados verificados pela nossa equipe:',
    cards: ['Parque Ibirapuera', 'MASP', 'Pinacoteca de SP']
  },
  libras: {
    text: 'Esses locais têm intérprete de Libras disponível em programações regulares:',
    cards: ['MASP', 'SESC Avenida Paulista', 'Pinacoteca de SP']
  },
  audio: {
    text: 'Para audiodescrição, esses museus e espaços têm o recurso disponível:',
    cards: ['MASP', 'SESC Avenida Paulista', 'Pinacoteca de SP']
  },
  parque: {
    text: 'Parques acessíveis em SP — ideais para um dia ao ar livre com toda a família:',
    cards: ['Parque Ibirapuera', 'Parque Villa-Lobos']
  },
  gratis: {
    text: 'Locais gratuitos e acessíveis em SP:',
    cards: ['Parque Ibirapuera', 'Parque Villa-Lobos', 'SESC Avenida Paulista']
  },
  neuro: {
    text: 'Espaços neurodiverso friendly com ambientes calmos e adaptados:',
    cards: ['Parque Ibirapuera', 'SESC Avenida Paulista', 'Parque Villa-Lobos']
  }
};

function fillAI(text) {
  document.getElementById('aiInput').value = text;
  handleAISearch();
}

function handleAISearch() {
  const query = document.getElementById('aiInput').value.toLowerCase();
  let response = aiResponses.default;
  if (query.includes('cadeirante') || query.includes('rampa') || query.includes('mobilidade')) response = aiResponses.cadeirante;
  else if (query.includes('libras') || query.includes('surdo')) response = aiResponses.libras;
  else if (query.includes('audio') || query.includes('visual') || query.includes('cego')) response = aiResponses.audio;
  else if (query.includes('parque') || query.includes('verde') || query.includes('ar livre')) response = aiResponses.parque;
  else if (query.includes('gratu') || query.includes('grátis') || query.includes('free')) response = aiResponses.gratis;
  else if (query.includes('neuro') || query.includes('autismo') || query.includes('tdah')) response = aiResponses.neuro;

  document.getElementById('aiResultText').textContent = response.text;
  document.getElementById('aiResultCards').innerHTML = response.cards.map(name => {
    const key = Object.keys(places).find(k => places[k].name === name);
    const p = places[key];
    return `<div class="ai-result-card" onclick="openModalById('${key}')" tabindex="0" role="button" onkeypress="if(event.key==='Enter')openModalById('${key}')">
      <div class="arc-name">${p.name}</div>
      <div class="arc-sub">${p.cat} · ⭐ ${p.rating}</div>
    </div>`;
  }).join('');
  document.getElementById('aiResult').classList.add('visible');
  document.getElementById('aiResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

document.getElementById('aiInput').addEventListener('keypress', e => {
  if (e.key === 'Enter') handleAISearch();
});

/* ===== MOBILE NAV ===== */
function openMobileNav() {
  document.getElementById('mobileNav').classList.add('open');
  document.getElementById('hamburgerBtn').setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('hamburgerBtn').setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

/* ===== INIT ===== */
applyFilters();
