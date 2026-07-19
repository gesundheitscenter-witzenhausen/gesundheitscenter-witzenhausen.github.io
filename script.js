const button = document.querySelector('.menu-button');
const nav = document.querySelector('#main-nav');

if (button && nav) {
  button.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
    });
  });
}

const page = document.body.dataset.page;
const map = {
  'startseite': 'index.html',
  'praxen': 'praxen-betriebe.html',
  'standort': 'standort.html',
  'wohnen': 'wohnen.html',
  'freie-flaechen': 'freie-flaechen.html',
  'presse': 'presse.html',
  'kontakt': 'kontakt.html'
};

if (map[page]) {
  document.querySelectorAll('.main-nav a').forEach(link => {
    if (link.getAttribute('href') === map[page]) {
      link.setAttribute('aria-current', 'page');
      link.style.color = 'var(--green-700)';
    }
  });
}


document.querySelectorAll('.copy-code[data-code]').forEach((button) => {
  button.addEventListener('click', async () => {
    const code = button.dataset.code;
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code);
      const original = button.textContent;
      button.textContent = 'Kopiert';
      setTimeout(() => {
        button.textContent = original;
      }, 1800);
    } catch (error) {
      window.prompt('Gutscheincode kopieren:', code);
    }
  });
});
document.querySelectorAll('.copy-code[data-code]').forEach((button) => {
  button.addEventListener('click', async () => {
    const code = button.dataset.code;
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code);
      const original = button.textContent;
      button.textContent = 'Kopiert';

      setTimeout(() => {
        button.textContent = original;
      }, 1800);
    } catch (error) {
      window.prompt('Gutscheincode kopieren:', code);
    }
  });
});
