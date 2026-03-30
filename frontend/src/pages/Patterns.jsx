import { useState, useEffect } from 'react';
import PatternForm from '../components/Pattern/PatternForm';
import PatternList from '../components/Pattern/PatternList';
import api from '../services/api';

const Patterns = () => {
    const [patterns, setPatterns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingPattern, setEditingPattern] = useState(null);

    useEffect(() => {
        fetchPatterns();
    }, []);

    const fetchPatterns = async () => {
        try {
            const { data } = await api.get('/patterns');
            setPatterns(data);
        } catch (error) {
            console.error('Erreur:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePatternAdded = (newPattern) => {
        setPatterns([newPattern, ...patterns]);
    };

    const handlePatternUpdated = (updatedPattern) => {
        setPatterns(patterns.map(p => p.id === updatedPattern.id ? updatedPattern : p));
        setEditingPattern(null);
    };

    const handleEdit = (pattern) => {
        setEditingPattern(pattern);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/patterns/${id}`);
            setPatterns(patterns.filter(p => p.id !== id));
            if (editingPattern && editingPattern.id === id) {
                setEditingPattern(null);
            }
        } catch (error) {
            console.error('Erreur suppression:', error);
            alert('Erreur lors de la suppression du patron');
        }
    };

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ color: '#333' }}>Mes Patrons</h1>
                <span style={{ background: '#eee', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 'bold' }}>
                    {patterns.length} patron{patterns.length > 1 ? 's' : ''}
                </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem', alignItems: 'start' }}>
                <div>
                    <PatternForm
                        onPatternAdded={handlePatternAdded}
                        onPatternUpdated={handlePatternUpdated}
                        initialData={editingPattern}
                        onCancelEdit={() => setEditingPattern(null)}
                    />
                </div>

                <div>
                    {loading ? (
                        <p>Chargement...</p>
                    ) : (
                        <PatternList
                            patterns={patterns}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default Patterns;
