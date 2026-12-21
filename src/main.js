import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './style.css';

const year = document.querySelector('#year');

if (year) {
  year.textContent = String(new Date().getFullYear());
}

