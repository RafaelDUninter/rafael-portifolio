// OBS: utilizei alguns extras ao ensinado na disciplina para deixar o site mais completo

// Mobile menu
const btnMenu = document.querySelector('#btnMenu');
const navList = document.querySelector('#navList');

// o "?" após o btnMenu é apenas para evitar erros caso o elemento nao exista
btnMenu?.addEventListener('click', () => {
  navList.classList.toggle('show');
  btnMenu.setAttribute('aria-expanded', navList.classList.contains('show'));
});
	
// ativar link no scroll
const sections = ['#hero','#sobre','#formacao','#portfolio','#contato'].map(id => document.querySelector(id));
const links = document.querySelectorAll('.nav-link');

function setActive() {
	const scrollY = window.scrollY + 80;
	let current = sections.find(sec => sec && scrollY < sec.offsetTop)?.id || 'hero';
	links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
}

document.addEventListener('scroll', setActive);
window.addEventListener('load', setActive);

// Smooth scroll
links.forEach(a => a.addEventListener('click', e => {
	const href = a.getAttribute('href');
	if (!href?.startsWith('#')) return;
	e.preventDefault();
	document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	navList.classList.remove('show');
}));

// form de contato
const form = document.querySelector('#contactForm');
const formStatus = document.querySelector('#formStatus');

form?.addEventListener('submit', e => {
	e.preventDefault();
	const { nome, email, mensagem } = Object.fromEntries(new FormData(form).entries());
	
	formStatus.style.color = (nome && email && mensagem) ? '#a7f3d0' : '#fecaca';
	formStatus.textContent = (nome && email && mensagem)
		? 'Mensagem enviada!'
		: 'Preencha os campos obrigatórios.';
		if (nome && email && mensagem) form.reset();
});
