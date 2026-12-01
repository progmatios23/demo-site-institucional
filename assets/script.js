const raiz = document.documentElement;
const tema = document.getElementById('tema');
const salvo = localStorage.getItem('tema');
if (salvo) raiz.dataset.tema = salvo;
const aplicarEstadoTema = () => tema?.setAttribute('aria-pressed', String(raiz.dataset.tema === 'escuro'));
aplicarEstadoTema();
tema?.addEventListener('click', () => {
  raiz.dataset.tema = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  localStorage.setItem('tema', raiz.dataset.tema);
  aplicarEstadoTema();
});

const nav = document.getElementById('nav');
const menu = document.getElementById('menu');
menu?.addEventListener('click', () => {
  const aberto = nav.classList.toggle('aberto');
  menu.setAttribute('aria-expanded', String(aberto));
});
nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('aberto')));
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && nav?.classList.contains('aberto')) {
    nav.classList.remove('aberto');
    menu?.setAttribute('aria-expanded', 'false');
    menu?.focus();
  }
});

const form = document.getElementById('formContato');
const status = document.getElementById('status');
form?.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const dados = new FormData(form);
  const nome = String(dados.get('nome') || '').trim();
  const email = String(dados.get('email') || '').trim();
  const mensagem = String(dados.get('mensagem') || '').trim();
  if (nome.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || mensagem.length < 10) {
    status.textContent = 'Confira nome, e-mail e uma descrição com pelo menos 10 caracteres.';
    return;
  }
  status.textContent = 'Demonstração: mensagem registrada só nesta página; nada foi enviado.';
  form.reset();
});
