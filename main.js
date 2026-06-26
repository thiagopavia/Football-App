import { fetchTeamsByLeague } from '/src/api/api.js';
import './styles.css';

let todosLosEquipos = [];

// Nodos del DOM
const grillaEquipos = document.getElementById('teams-grid');
const botonesLigas = document.querySelectorAll('.league-btn');
const buscadorInput = document.getElementById('search-input');
const selectorOrden = document.getElementById('sort-select');
const btnRandom = document.getElementById('random-btn');

// Para favoritos (para el onclick de HTML)
window.toggleFavorito = function(itemString) {
    const item = JSON.parse(decodeURIComponent(itemString));
    let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];

    const index = favoritos.findIndex(f => f.team.id === item.team.id);

    if (index > -1) {
        favoritos.splice(index, 1);
    } else {
        favoritos.push(item);
    }

    localStorage.setItem('favoritos', JSON.stringify(favoritos));
    filtrarYRenderizar();
};

async function cargarLiga(idLiga) {
    botonesLigas.forEach(b => b.classList.remove('active'));
    document.querySelector(`[data-league="${idLiga}"]`)?.classList.add('active');

    todosLosEquipos = await fetchTeamsByLeague(idLiga);
    filtrarYRenderizar();
}

function filtrarYRenderizar() {
    let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];

    let filtrados = todosLosEquipos.filter(t =>
        t.team.name.toLowerCase().includes(buscadorInput.value.toLowerCase())
    );

    if (selectorOrden.value === 'desc') {
        filtrados.reverse();
    }

    grillaEquipos.innerHTML = filtrados.map(item => {
        const esFav = favoritos.find(f => f.team.id === item.team.id);
        const itemEncoded = encodeURIComponent(JSON.stringify(item));

        return `
        <div class="team-card">
            <button class="fav-btn" onclick="toggleFavorito('${itemEncoded}')">
                ${esFav ? '❤️' : '🤍'}
            </button>
            <img src="${item.team.logo}" loading="lazy" style="width: 80px; height: 80px;">
            <h3>${item.team.name}</h3>
            <a href="/src/pages/detalle-equipo/detalle.html?id=${item.team.id}" class="detail-btn">Ver Detalles</a>
            <a href="/src/pages/jugadores/jugadores.html?id=${item.team.id}" class="detail-btn" style="margin-top: 10px; background-color: #333;">Ver Jugadores</a>
        </div>
        `;
    }).join('');
}

if (btnRandom) {
    btnRandom.addEventListener('click', () => {
        if (todosLosEquipos.length > 0) {
            const azar = Math.floor(Math.random() * todosLosEquipos.length);
            window.location.href = `src/pages/detalle-equipo/detalle.html?id=${todosLosEquipos[azar].team.id}`;
        }
    });
}

buscadorInput.addEventListener('input', filtrarYRenderizar);
selectorOrden.addEventListener('change', filtrarYRenderizar);

botonesLigas.forEach(btn => {
    btn.addEventListener('click', () => cargarLiga(btn.dataset.league));
});

document.addEventListener('DOMContentLoaded', () => cargarLiga('39'));