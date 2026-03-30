const bcrypt = require('bcryptjs');
const prisma = require('../config/db');
const { generateToken } = require('../utils/jwt');

// POST /api/auth/register
const register = async (req, res) => {
    try {
        const { prenom, email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ error: 'Email et mot de passe obligatoires' });
        }

        // Validation sécurité mot de passe
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                error: 'Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial (!@#$%^&*).'
            });
        }

        // Vérifier si l'utilisateur existe déjà
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return res.status(400).json({ error: 'Cet email est déjà utilisé' });
        }

        // Hacher le mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        // Créer l'utilisateur
        const user = await prisma.user.create({
            data: {
                prenom: prenom || '',
                email,
                password: hashedPassword
            }
        });

        // Générer le token
        const token = generateToken(user.id);

        res.status(201).json({
            message: 'Inscription réussie',
            user: {
                id: user.id,
                prenom: user.prenom,
                email: user.email
            },
            token
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ error: 'Erreur lors de l\'inscription' });
    }
};

// POST /api/auth/login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ error: 'Email et mot de passe obligatoires' });
        }

        // Chercher l'utilisateur
        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
        }

        // Vérifier le mot de passe
        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
            return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
        }

        // Générer le token
        const token = generateToken(user.id);

        res.json({
            message: 'Connexion réussie',
            user: {
                id: user.id,
                prenom: user.prenom,
                email: user.email
            },
            token
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Erreur lors de la connexion' });
    }
};

// GET /api/auth/me
const getMe = async (req, res) => {
    try {
        res.json({
            user: {
                id: req.user.id,
                prenom: req.user.prenom,
                email: req.user.email
            }
        });
    } catch (error) {
        console.error('GetMe error:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

// PUT /api/auth/password
const updatePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const userId = req.user.id;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ error: 'Tous les champs sont requis' });
        }

        // Validation sécurité mot de passe
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({
                error: 'Le nouveau mot de passe ne respecte pas les critères de sécurité.'
            });
        }

        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) return res.status(404).json({ error: 'Utilisateur non trouvé' });

        const isValid = await bcrypt.compare(currentPassword, user.password);
        if (!isValid) {
            return res.status(400).json({ error: 'Mot de passe actuel incorrect' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await prisma.user.update({
            where: { id: userId },
            data: { password: hashedPassword }
        });

        res.json({ message: 'Mot de passe mis à jour avec succès' });
    } catch (error) {
        console.error('Update password error:', error);
        res.status(500).json({ error: 'Erreur lors de la mise à jour du mot de passe' });
    }
};

// DELETE /api/auth/delete
const deleteAccount = async (req, res) => {
    try {
        const userId = req.user.id;
        // Grâce au onDelete: Cascade dans le schéma, cela supprimera aussi les tissus et patrons
        await prisma.user.delete({ where: { id: userId } });
        res.json({ message: 'Compte supprimé avec succès' });
    } catch (error) {
        console.error('Delete account error:', error);
        res.status(500).json({ error: 'Erreur lors de la suppression du compte' });
    }
};

module.exports = { register, login, getMe, updatePassword, deleteAccount };
