import { useState, useEffect } from 'react';
import api from '../../services/api';

const PatternForm = ({ onPatternAdded, onPatternUpdated, initialData, onCancelEdit }) => {
    const [formData, setFormData] = useState({
        nom: '',
        tags: '',
        format_pdf: false,
        format_pochette: false,
        notes: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (initialData) {
            setFormData({
                nom: initialData.nom,
                tags: initialData.tags || '',
                format_pdf: initialData.format_pdf,
                format_pochette: initialData.format_pochette,
                notes: initialData.notes || ''
            });
        } else {
            setFormData({
                nom: '',
                tags: '',
                format_pdf: false,
                format_pochette: false,
                notes: ''
            });
        }
    }, [initialData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Validation basique : au moins un format doit être sélectionné
        if (!formData.format_pdf && !formData.format_pochette) {
            setError('Veuillez sélectionner au moins un format (PDF ou Pochette)');
            setLoading(false);
            return;
        }

        try {
            if (initialData) {
                const { data } = await api.put(`/patterns/${initialData.id}`, formData);
                onPatternUpdated(data);
            } else {
                const { data } = await api.post('/patterns', formData);
                onPatternAdded(data);
            }

            if (!initialData) {
                setFormData({
                    nom: '',
                    tags: '',
                    format_pdf: false,
                    format_pochette: false,
                    notes: ''
                });
            }
        } catch (err) {
            setError(initialData ? 'Erreur lors de la modification' : 'Erreur lors de l\'ajout du patron');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '1rem' }}>{initialData ? 'Modifier le patron' : 'Ajouter un patron'}</h3>
            {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
                <div>
                    <label>Nom du patron *</label>
                    <input
                        type="text"
                        value={formData.nom}
                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                        required
                        style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                    />
                </div>

                <div>
                    <label>Tags (séparés par des virgules)</label>
                    <input
                        type="text"
                        value={formData.tags}
                        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                        placeholder="Ex: robe, été, jersey"
                        style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '2rem', marginTop: '0.5rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={formData.format_pdf}
                            onChange={(e) => setFormData({ ...formData, format_pdf: e.target.checked })}
                        />
                        Format PDF
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={formData.format_pochette}
                            onChange={(e) => setFormData({ ...formData, format_pochette: e.target.checked })}
                        />
                        Format Pochette
                    </label>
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

export default PatternForm;
