import './assets/styles/main.scss'
import { Header } from './mvc/views/shared/Header.js';
import { Footer } from './mvc/views/shared/Footer';

const app = document.getElementById('app-machi');
app.innerHTML = `
  <header id="site-header">${Header({ /* e.g., username:'Marcelo' */ })}</header>
  <main id="view"></main>
  <footer id="site-footer">${Footer()}</footer>
`;

import { Router } from './mvc/controllers/Router.js';
Router.mount(document.getElementById('view'));