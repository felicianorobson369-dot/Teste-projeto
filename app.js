const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const search = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.category-card')];
const count = document.getElementById('resultCount');
const empty = document.getElementById('emptyState');
let selected = 'todos';
function updateCategories() {
  const term = search.value.trim().toLocaleLowerCase('pt-BR');
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = selected === 'todos' || card.dataset.category === selected;
    const matchesText = !term || card.innerText.toLocaleLowerCase('pt-BR').includes(term);
    card.hidden = !(matchesCategory && matchesText);
    if (!card.hidden) visible++;
  });
  count.textContent = `${visible} ${visible === 1 ? 'categoria encontrada' : 'categorias encontradas'}`;
  empty.querySelector('h3').textContent = term ? 'Não encontramos essa categoria' : 'Estamos preparando novas descobertas';
  empty.querySelector('p').textContent = term ? 'Tente pesquisar com outras palavras. Os atrativos serão adicionados após confirmação das informações.' : 'Os atrativos serão adicionados após pesquisa e confirmação das informações com seus responsáveis.';
}
cards.forEach(card => card.addEventListener('click', () => {
  selected = card.dataset.category;
  cards.forEach(c => c.classList.toggle('active', c === card));
  updateCategories();
}));
search.addEventListener('input', updateCategories);
updateCategories();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
}
