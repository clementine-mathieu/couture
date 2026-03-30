const prisma = require('../config/db');

// GET /api/fabrics - Récupérer tous les tissus de l'utilisateur
const getAll = async (req, res) => {
    try {
        const fabrics = await prisma.fabric.findMany({
            where: { userId: req.user.id },
            include: {
                pattern: {
                    select: { id: true, nom: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        res.json(fabrics);
    } catch (error) {
        console.error('GetAll fabrics error:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération des tissus' });
    }
};

// GET /api/fabrics/:id - Récupérer un tissu par ID
const getById = async (req, res) => {
    try {
        const { id } = req.params;

        const fabric = await prisma.fabric.findFirst({
            where: {
                id: parseInt(id),
                userId: req.user.id
            },
            include: {
                pattern: {
                    select: { id: true, nom: true }
                }
            }
        });

        if (!fabric) {
            return res.status(404).json({ error: 'Tissu non trouvé' });
        }

        res.json(fabric);
    } catch (error) {
        console.error('GetById fabric error:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération du tissu' });
    }
};

// POST /api/fabrics - Créer un nouveau tissu
const create = async (req, res) => {
    try {
        const { nom, matiere, length_cm, laize, notes, patternId } = req.body;

        if (!nom || !length_cm) {
            return res.status(400).json({ error: 'Nom et longueur obligatoires' });
        }

        const fabric = await prisma.fabric.create({
            data: {
                nom,
                matiere: matiere || null,
                length_cm: parseInt(length_cm),
                laize: laize ? parseInt(laize) : 140,
                notes: notes || null,
                userId: req.user.id,
                patternId: patternId ? parseInt(patternId) : null
            },
            include: {
                pattern: {
                    select: { id: true, nom: true }
                }
            }
        });

        res.status(201).json(fabric);
    } catch (error) {
        console.error('Create fabric error:', error);
        res.status(500).json({ error: 'Erreur lors de la création du tissu' });
    }
};

// PUT /api/fabrics/:id - Mettre à jour un tissu
const update = async (req, res) => {
    try {
        const { id } = req.params;
        const { nom, matiere, length_cm, laize, notes, patternId } = req.body;

        // Vérifier que le tissu appartient à l'utilisateur
        const existingFabric = await prisma.fabric.findFirst({
            where: {
                id: parseInt(id),
                userId: req.user.id
            }
        });

        if (!existingFabric) {
            return res.status(404).json({ error: 'Tissu non trouvé' });
        }

        const fabric = await prisma.fabric.update({
            where: { id: parseInt(id) },
            data: {
                nom: nom !== undefined ? nom : existingFabric.nom,
                matiere: matiere !== undefined ? matiere : existingFabric.matiere,
                length_cm: length_cm !== undefined ? parseInt(length_cm) : existingFabric.length_cm,
                laize: laize !== undefined ? parseInt(laize) : existingFabric.laize,
                notes: notes !== undefined ? notes : existingFabric.notes,
                patternId: patternId !== undefined ? (patternId ? parseInt(patternId) : null) : existingFabric.patternId
            },
            include: {
                pattern: {
                    select: { id: true, nom: true }
                }
            }
        });

        res.json(fabric);
    } catch (error) {
        console.error('Update fabric error:', error);
        res.status(500).json({ error: 'Erreur lors de la mise à jour du tissu' });
    }
};

// DELETE /api/fabrics/:id - Supprimer un tissu
const remove = async (req, res) => {
    try {
        const { id } = req.params;

        // Vérifier que le tissu appartient à l'utilisateur
        const existingFabric = await prisma.fabric.findFirst({
            where: {
                id: parseInt(id),
                userId: req.user.id
            }
        });

        if (!existingFabric) {
            return res.status(404).json({ error: 'Tissu non trouvé' });
        }

        await prisma.fabric.delete({
            where: { id: parseInt(id) }
        });

        res.json({ message: 'Tissu supprimé avec succès' });
    } catch (error) {
        console.error('Delete fabric error:', error);
        res.status(500).json({ error: 'Erreur lors de la suppression du tissu' });
    }
};

module.exports = { getAll, getById, create, update, remove };
