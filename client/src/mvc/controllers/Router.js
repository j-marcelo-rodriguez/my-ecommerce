import { HomeView } from '../views/HomeView.js';
// import { ProductsView } from '../views/ProductsView.js';

const routes = {
    '/': HomeView,
    // '/productos': ProductsView,
};

function render(target) {
    const path = location.hash.replace('#', '') || '/';
    const View = routes[path] ?? HomeView;
    target.innerHTML = View();
}

export const Router = {
    mount(target) {
        render(target);
        addEventListener('hashchange', () => render(target));
    }
};
