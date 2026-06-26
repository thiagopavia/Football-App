const API_KEY = '9c846237915b32d658fb2f9318feec74';
const URL_BASE = 'https://v3.football.api-sports.io';

export async function fetchTeamsByLeague(idLiga) {
    try {
        const respuesta = await fetch(`${URL_BASE}/teams?league=${idLiga}&season=2023`, {
            method: 'GET',
            headers: {
                'x-apisports-key': API_KEY
            }
        });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        return datos.response || [];
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function fetchTeamDetails(idEquipo) {
    try {
        const respuesta = await fetch(`${URL_BASE}/teams?id=${idEquipo}`, {
            method: 'GET',
            headers: {
                'x-apisports-key': API_KEY
            }
        });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        return datos.response ? datos.response[0] : null;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function fetchJugadoresByTeam(teamId) {
    try {
        const respuesta = await fetch(`${URL_BASE}/players?team=${teamId}&season=2023`, {
            method: 'GET',
            headers: {
                'x-apisports-key': API_KEY
            }
        });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        return datos.response || [];
    } catch (error) {
        console.error(error);
        throw error;
    }
}