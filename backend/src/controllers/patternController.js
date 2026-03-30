const prisma = require('../config/db');

// GET /api/patterns - Récupérer tous les patrons de l'utilisateur
const getAll = async (req, res) => {
    try {
        const patterns = await prisma.pattern.findMany({
            where: { userId: req.user.id },
            include: {
                fabrics: {
                    select: { id: true, nom: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        res.json(patterns);
    } catch (error) {
        console.error('GetAll patterns error:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération des patrons' });
    }
};

// GET /api/patterns/:id - Récupérer un patron par ID
const getById = async (req, res) => {
    try {
        const { id } = req.params;

        const pattern = await prisma.pattern.findFirst({
            where: {
                id: parseInt(id),
                userId: req.user.id
            },
            include: {
                fabrics: {
                    select: { id: true, nom: true }
                }
            }
        });

        if (!pattern) {
            return res.status(404).json({ error: 'Patron non trouvé' });
        }

        res.json(pattern);
    } catch (error) {
        console.error('GetById pattern error:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération du patron' });
    }
};

// POST /api/patterns - Créer un nouveau patron
const create = async (req, res) => {
    try {
        const { nom, tags, format_pdf, format_pochette, notes } = req.body;

        if (!nom) {
            return res.status(400).json({ error: 'Le nom du patron est obligatoire' });
        }

        const pattern = await prisma.pattern.create({
            data: {
                nom,
                tags: tags || null,
                format_pdf: format_pdf === true,
                format_pochette: format_pochette === true,
                notes: notes || null,
                userId: req.user.id
            }
        });

        res.status(201).json(pattern);
    } catch (error) {
        console.error('Create pattern error:', error);
        res.status(500).json({ error: 'Erreur lors de la création du patron' });
    }
};

// PUT /api/patterns/:id - Mettre à jour un patron
const update = async (req, res) => {
    try {
        const { id } = req.params;
        const { nom, tags, format_pdf, format_pochette, notes } = req.body;

        // Vérifier que le patron appartient à l'utilisateur
        const existingPattern = await prisma.pattern.findFirst({
            where: {
                id: parseInt(id),
                userId: req.user.id
            }
        });

        if (!existingPattern) {
            return res.status(404).json({ error: 'Patron non trouvé' });
        }

        const pattern = await prisma.pattern.update({
            where: { id: parseInt(id) },
            data: {
                nom: nom !== undefined ? nom : existingPattern.nom,
                tags: tags !== undefined ? tags : existingPattern.tags,
                format_pdf: format_pdf !== undefined ? format_pdf : existingPattern.format_pdf,
                format_pochette: format_pochette !== undefined ? format_pochette : existingPattern.format_pochette,
                notes: notes !== undefined ? notes : existingPattern.notes
            },
            include: {
                fabrics: {
                    select: { id: true, nom: true }
                }
            }
        });

        res.json(pattern);
    } catch (error) {
        console.error('Update pattern error:', error);
        res.status(500).json({ error: 'Erreur lors de la mise à jour du patron' });
    }
};

// DELETE /api/patterns/:id - Supprimer un patron
const remove = async (req, res) => {
    try {
        const { id } = req.params;

        // Vérifier que le patron appartient à l'utilisateur
        const existingPattern = await prisma.pattern.findFirst({
            where: {
                id: parseInt(id),
                userId: req.user.id
            }
        });

        if (!existingPattern) {
            return res.status(404).json({ error: 'Patron non trouvé' });
        }

        // Délier les tissus associés avant suppression
        await prisma.fabric.updateMany({
            where: { patternId: parseInt(id) },
            data: { patternId: null }
        });

        await prisma.pattern.delete({
            where: { id: parseInt(id) }
        });

        res.json({ message: 'Patron supprimé avec succès' });
    } catch (error) {
        console.error('Delete pattern error:', error);
        res.status(500).json({ error: 'Erreur lors de la suppression du patron' });
    }
};

module.exports = { getAll, getById, create, update, remove };
