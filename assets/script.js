const raiz = document.documentElement;
const tema = document.getElementById('tema');
const salvo = localStorage.getItem('tema');
if (salvo) raiz.dataset.tema = salvo;
tema?.addEventListener('click', () => {
  raiz.dataset.tema = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  localStorage.setItem('tema', raiz.dataset.tema);
});

const nav = document.getElementById('nav');
const menu = document.getElementById('menu');
menu?.addEventListener('click', () => {
  const aberto = nav.classList.toggle('aberto');
  menu.setAttribute('aria-expanded', String(aberto));
});
nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('aberto')));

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
  status.textContent = 'Mensagem registrada. Respondemos com o escopo da primeira etapa em até dois dias úteis.';
  form.reset();
});
