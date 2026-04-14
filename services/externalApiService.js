const axios = require('axios');
const Player = require('../models/Player');

const FOOTBALL_DATA_API_BASE_URL = 'https://api.football-data.org/v4';
const API_KEY = process.env.FOOTBALL_DATA_API_KEY;

const axiosInstance = axios.create({
    baseURL: FOOTBALL_DATA_API_BASE_URL,
    headers: {
        'X-Auth-Token': API_KEY
    }
});

/**
 * Mappe la position de l'API externe vers notre format interne
 */
const mapPosition = (externalPosition) => {
    switch(externalPosition) {
        case 'Goalkeeper': return 'GDB';
        case 'Defence': return 'DEF';
        case 'Midfield': return 'MIL';
        case 'Offence': return 'ATT';
        default: return 'MIL';
    }
}

/**
 * Synchronise les joueurs d'une équipe donnée (ex. 86 pour Real Madrid)
 */
const syncTeamPlayers = async (teamId) => {
    try {
        if (!API_KEY || API_KEY === 'your_api_key_here') {
            throw new Error("Clé API non configurée. Veuillez ajouter FOOTBALL_DATA_API_KEY dans le fichier .env");
        }

        console.log(`Synchronisation de l'équipe ${teamId}...`);
        const response = await axiosInstance.get(`/teams/${teamId}`);
        const squad = response.data.squad;
        const teamName = response.data.shortName || response.data.name;

        let syncedCount = 0;

        for (const member of squad) {
            // Uniquement les joueurs, on ignore les entraineurs (COACH)
            if (member.position) {
                const [firstName, ...lastNames] = member.name.split(' ');
                const lastName = lastNames.join(' ') || member.name;

                await Player.findOneAndUpdate(
                    { firstName, lastName }, // Critères de recherche basiques
                    {
                        firstName,
                        lastName,
                        position: mapPosition(member.position),
                        team: teamName,
                        nationality: member.nationality || 'Unknown',
                        birthDate: member.dateOfBirth
                    },
                    { upsert: true, new: true, runValidators: true }
                );
                syncedCount++;
            }
        }

        return { success: true, message: `${syncedCount} joueurs synchronisés pour l'équipe ${teamName}` };
    } catch (error) {
        console.error("Erreur de synchronisation:", error.message);
        throw error;
    }
};

module.exports = {
    syncTeamPlayers
};
