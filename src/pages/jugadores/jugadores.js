import { fetchJugadoresByTeam } from '/src/api/api.js';

const urlParams = new URLSearchParams(window.location.search);
const teamId = urlParams.get('id');
const grilla = document.getElementById('jugadores-grid');

async function cargarJugadores() {
    if (!teamId) {
        grilla.innerHTML = '<p class="mensaje-estado">Error: No se especificó el equipo.</p>';
        return;
    }

    try {
        const jugadores = await fetchJugadoresByTeam(teamId);

        if (!jugadores || jugadores.length === 0) {
            grilla.innerHTML = '<p class="mensaje-estado">No hay datos de jugadores disponibles para este equipo.</p>';
            return;
        }

        grilla.innerHTML = jugadores.map(j => {
            const foto = j.player.photo || 'https://via.placeholder.com/100';
            const posicion = j.statistics?.[0]?.games?.position || 'No especificada';
            const edad = j.player.age || '-';

            return `
            <div class="team-card">
                <img src="${foto}" alt="${j.player.name}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover;">
                <h3 style="margin-top:15px;">${j.player.name}</h3>
                <p style="color: var(--texto-secundario); font-size: 14px;">Posición: ${posicion}</p>
                <p style="color: var(--texto-secundario); font-size: 14px;">Edad: ${edad}</p>
            </div>
            `;
        }).join('');

    } catch (error) {
        console.error(error);
        grilla.innerHTML = '<p class="mensaje-estado error-msg">Hubo un problema de conexión al cargar la plantilla.</p>';
    }
}

document.addEventListener('DOMContentLoaded', cargarJugadores);