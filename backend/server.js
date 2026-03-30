require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Import des routes
const authRoutes = require('./src/routes/authRoutes');
const fabricRoutes = require('./src/routes/fabricRoutes');
const patternRoutes = require('./src/routes/patternRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173', // Vite dev server
    credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/fabrics', fabricRoutes);
app.use('/api/patterns', patternRoutes);

// Route de base
app.get('/', (req, res) => {
    res.json({
        message: 'API Gestion de Stock Couture',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            fabrics: '/api/fabrics',
            patterns: '/api/patterns'
        }
    });
});

// Gestion des erreurs 404
app.use((req, res) => {
    res.status(404).json({ error: 'Route non trouvée' });
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
