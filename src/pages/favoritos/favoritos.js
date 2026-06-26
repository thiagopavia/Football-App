document.addEventListener('DOMContentLoaded', () => {
    const grilla = document.getElementById('favoritos-grid');
    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];

    if (favoritos.length === 0) {
        grilla.innerHTML = '<p class="mensaje-estado">No has añadido equipos a favoritos todavía.</p>';
        return;
    }

    grilla.innerHTML = favoritos.map(item => `
        <div class="team-card">
            <img src="${item.team.logo}" loading="lazy" style="width: 80px; height: 80px;">
            <h3>${item.team.name}</h3>
            <a href="/src/pages/detalle-equipo/detalle.html?id=${item.team.id}" class="detail-btn">Ver Detalles</a>
        </div>
    `).join('');
});