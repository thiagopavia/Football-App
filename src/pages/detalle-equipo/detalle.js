import { fetchTeamDetails } from '../../api/api.js';
import './detalles.css';

// Nodos del DOM
const contenidoDetalle = document.getElementById('detail-content');
const contenedorEstado = document.getElementById('status-container');
const textoEstado = document.getElementById('status-text');

const escudoEquipo = document.getElementById('team-badge');
const nombreEquipo = document.getElementById('team-name');
const ligaEquipo = document.getElementById('team-league');
const descripcionEquipo = document.getElementById('team-description');

const fotoEstadio = document.getElementById('stadium-thumb');
const nombreEstadio = document.getElementById('stadium-name');
const anoFundacion = document.getElementById('team-formed');
const sitioWeb = document.getElementById('team-website');

function mostrarEstado(mensaje, esError = false) {
    contenidoDetalle.classList.add('hidden');
    contenedorEstado.classList.remove('hidden');
    textoEstado.textContent = mensaje;
    textoEstado.className = esError ? "mensaje-estado error-msg" : "mensaje-estado";
}

function cargarDatosEnPantalla(data) {
    const club = data.team;
    const estadio = data.venue;

    nombreEquipo.textContent = club.name || 'Equipo Desconocido';
    ligaEquipo.textContent = `País: ${club.country || 'No especificado'}`;

    descripcionEquipo.innerHTML = `
        <p style="margin: 8px 0;"><strong>Nombre Comercial:</strong> ${club.name}</p>
        <p style="margin: 8px 0;"><strong>Ciudad / Sede:</strong> ${estadio?.city || 'No registrada'}</p>
        <p style="margin: 8px 0;"><strong>Capacidad Máxima:</strong> ${estadio?.capacity ? estadio.capacity.toLocaleString() + ' espectadores' : 'No disponible'}</p>
        <p style="margin: 8px 0;"><strong>Tipo de Superficie:</strong> ${estadio?.surface || 'Césped natural'}</p>
    `;

    nombreEstadio.textContent = `Estadio: ${estadio?.name || 'No registrado'}`;
    anoFundacion.textContent = `Fundación: ${club.founded || 'Desconocida'}`;
    sitioWeb.textContent = `Dirección: ${estadio?.address || 'No disponible'}`;

    escudoEquipo.src = club.logo || 'https://placehold.co/150x150/1a1c1e/caf300?text=FC';
    escudoEquipo.alt = `Escudo de ${club.name}`;

    fotoEstadio.src = estadio?.image || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500';
    fotoEstadio.alt = `Estadio ${estadio?.name || 'Genérico'}`;

    contenedorEstado.classList.add('hidden');
    contenidoDetalle.classList.remove('hidden');
}

async function iniciarDetalles() {
    const parametrosURL = new URLSearchParams(window.location.search);
    const idEquipo = parametrosURL.get('id');

    if (!idEquipo) {
        mostrarEstado('Error: No se especificó ningún ID de equipo.', true);
        return;
    }

    mostrarEstado('Buscando detalles del club...');

    try {
        const data = await fetchTeamDetails(idEquipo);

        if (!data) {
            mostrarEstado('No se encontró información para el equipo seleccionado.', true);
            return;
        }

        cargarDatosEnPantalla(data);
    } catch (error) {
        console.error(error);
        mostrarEstado('Hubo un problema de conexión al cargar la ficha del club.', true);
    }
}

document.addEventListener('DOMContentLoaded', iniciarDetalles);