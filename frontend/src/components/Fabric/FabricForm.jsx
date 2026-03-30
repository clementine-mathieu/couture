import { useState, useEffect } from 'react';
import api from '../../services/api'; // Correct import path

const FabricForm = ({ onFabricAdded, onFabricUpdated, initialData, onCancelEdit }) => {
    const [formData, setFormData] = useState({
        nom: '',
        matiere: '',
        length_cm: '',
        laize: 140,
        notes: '',
        patternId: ''
    });
    const [patterns, setPatterns] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPatterns = async () => {
            try {
                const { data } = await api.get('/patterns');
                setPatterns(data);
            } catch (error) {
                console.error('Erreur chargement patrons:', error);
            }
        };
        fetchPatterns();
    }, []);

    useEffect(() => {
        if (initialData) {
            setFormData({
                nom: initialData.nom,
                matiere: initialData.matiere || '',
                length_cm: initialData.length_cm,
                laize: initialData.laize || 140,
                notes: initialData.notes || '',
                patternId: initialData.patternId || ''
            });
        } else {
            setFormData({
                nom: '',
                matiere: '',
                length_cm: '',
                laize: 140,
                notes: '',
                patternId: ''
            });
        }
    }, [initialData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const payload = {
                ...formData,
                patternId: formData.patternId ? parseInt(formData.patternId) : null
            };

            if (initialData) {
                // Mode Édition
                const { data } = await api.put(`/fabrics/${initialData.id}`, payload);
                onFabricUpdated(data);
            } else {
                // Mode Création
                const { data } = await api.post('/fabrics', payload);
                onFabricAdded(data);
            }

            // Reset only if not editing (or if parent handles reset via prop change, but safe to clear local state)
            if (!initialData) {
                setFormData({
                    nom: '',
                    matiere: '',
                    length_cm: '',
                    laize: 140,
                    notes: '',
                    patternId: ''
                });
            }
        } catch (err) {
            setError(initialData ? 'Erreur lors de la modification' : 'Erreur lors de l\'ajout du tissu');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '1rem' }}>{initialData ? 'Modifier le tissu' : 'Ajouter un tissu'}</h3>
            {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label>Nom *</label>
                        <input
                            type="text"
                            value={formData.nom}
                            onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                            required
                            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                        />
                    </div>
                    <div>
                        <label>Matière</label>
                        <input
                            type="text"
                            value={formData.matiere}
                            onChange={(e) => setFormData({ ...formData, matiere: e.target.value })}
                            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                        />
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label>Longueur (cm) *</label>
                        <input
                            type="number"
                            value={formData.length_cm}
                            onChange={(e) => setFormData({ ...formData, length_cm: e.target.value })}
                            required
                            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                        />
                    </div>
                    <div>
                        <label>Laize (cm)</label>
                        <input
                            type="number"
                            value={formData.laize}
                            onChange={(e) => setFormData({ ...formData, laize: e.target.value })}
                            style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                        />
                    </div>
                </div>

                <div>
                    <label>Lier à un patron</label>
                    <select
                        value={formData.patternId}
                        onChange={(e) => setFormData({ ...formData, patternId: e.target.value })}
                        style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                    >
                        <option value="">Aucun patron lié</option>
                        {patterns.map(p => (
                            <option key={p.id} value={p.id}>{p.nom}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label>Notes</label>
                    <textarea
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        rows="3"
                        style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            flex: 1,
                            padding: '0.75rem',
                            background: '#e91e63',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        {loading ? 'Enregistrement...' : (initialData ? 'Modifier' : 'Ajouter')}
                    </button>

                    {initialData && (
                        <button
                            type="button"
                            onClick={onCancelEdit}
                            style={{
                                padding: '0.75rem',
                                background: '#ddd',
                                color: '#333',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            Annuler
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default FabricForm;
