const toggle = document.getElementById('langToggle');
let language = 'en';
toggle.addEventListener('click', () => {
  language = language === 'en' ? 'sw' : 'en';
  document.documentElement.lang = language;
  document.querySelectorAll('[data-en][data-sw]').forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  toggle.textContent = language === 'en' ? 'SW' : 'EN';
});
document.getElementById('year').textContent = new Date().getFullYear();
