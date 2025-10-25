// Sélectionne le bouton du menu déroulant
const menuBtn = document.querySelector('.menu-btn');
const sousMenu = document.querySelector('.sous-menu');

// Événement de clic
menuBtn.addEventListener('click', (e) => {
  e.preventDefault(); // Empêche le lien de recharger la page
  sousMenu.style.display =
    sousMenu.style.display === 'block' ? 'none' : 'block';
});
