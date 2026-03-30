import { useState, useEffect } from 'react';
import FabricForm from '../components/Fabric/FabricForm';
import FabricList from '../components/Fabric/FabricList';
import api from '../services/api'; // Correct import path

const Fabrics = () => {
    const [fabrics, setFabrics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingFabric, setEditingFabric] = useState(null);

    useEffect(() => {
        fetchFabrics();
    }, []);

    const fetchFabrics = async () => {
        try {
            const { data } = await api.get('/fabrics');
            setFabrics(data);
        } catch (error) {
            console.error('Erreur:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFabricAdded = (newFabric) => {
        setFabrics([newFabric, ...fabrics]);
    };

    const handleFabricUpdated = (updatedFabric) => {
        setFabrics(fabrics.map(f => f.id === updatedFabric.id ? updatedFabric : f));
        setEditingFabric(null);
    };

    const handleEdit = (fabric) => {
        setEditingFabric(fabric);
        // Scroll to top to see form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/fabrics/${id}`);
            setFabrics(fabrics.filter(f => f.id !== id));
            if (editingFabric && editingFabric.id === id) {
                setEditingFabric(null);
            }
        } catch (error) {
            console.error('Erreur suppression:', error);
            alert('Erreur lors de la suppression du tissu');
        }
    };

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ color: '#333' }}>Ma Tissuthèque</h1>
                <span style={{ background: '#eee', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 'bold' }}>
                    {fabrics.length} tissu{fabrics.length > 1 ? 's' : ''}
                </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem', alignItems: 'start' }}>
                <div>
                    <FabricForm
                        onFabricAdded={handleFabricAdded}
                        onFabricUpdated={handleFabricUpdated}
                        initialData={editingFabric}
                        onCancelEdit={() => setEditingFabric(null)}
                    />
                </div>

                <div>
                    {loading ? (
                        <p>Chargement...</p>
                    ) : (
                        <FabricList
                            fabrics={fabrics}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default Fabrics;
