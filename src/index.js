import './style.css';
import loadHome from './home.js';
import loadMenu from './menu.js';
import loadContact from './contact.js';

document.addEventListener("DOMContentLoaded", () => {
  loadHome();

  document.getElementById("homeBtn").addEventListener("click", loadHome);
  document.getElementById("menuBtn").addEventListener("click", loadMenu);
  document.getElementById("contactBtn").addEventListener("click", loadContact);
});
