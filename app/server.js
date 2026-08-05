const express = require('express');
const { Pool } = require('pg'); // Utiliser une majuscule ici
const app = express();
const PORT = 3000;

// Configuration de la connexion PostgreSQL via les variables d'environnement
const pool = new Pool({ // Et instancier le nouveau Pool ici
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 5432,
});

app.get('/', async (req, res) => { // Correction de rest en res ici aussi
    try {
        const dbResult = await pool.query('SELECT NOW()');
        res.status(200).send(`
            <h1>Bienvenue sur l'Application Moderne GlobalTech</h1>
            <p>Statut : Fonctionnelle 🚀</p>
            <p>Connexion à la base de données PostgreSQL réussie à : ${dbResult.rows[0].now}</p>
        `);
    } catch (err) {
        console.error(err);
        res.status(500).send("Erreur de connexion à la base de données PostgreSQL.");
    }
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});

