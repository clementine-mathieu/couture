// Trigger Vite HMR
import api from '../../services/api';
import fabricIcon from '../../assets/fabric-icon.svg';

const FabricList = ({ fabrics, onEdit, onDelete }) => {
    if (!fabrics.length) {
        return <p style={{ color: '#666', fontStyle: 'italic' }}>Aucun tissu en stock pour le moment.</p>;
    }

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {fabrics.map((fabric) => (
                <div key={fabric.id} style={{
                    background: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    position: 'relative',
                    borderLeft: `4px solid ${fabric.pattern ? '#2196f3' : '#e91e63'}`
                }}>
                    <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <img src={fabricIcon} alt="Icône Tissu" style={{ width: '22px', height: '22px', objectFit: 'contain' }} />
                        {fabric.nom}
                    </h3>

                    <div style={{ display: 'flex', gap: '1rem', color: '#666', fontSize: '0.9rem', marginBottom: '1rem' }}>
                        <span>📏 {fabric.length_cm}x{fabric.laize} cm</span>
                        {fabric.matiere && <span>🧶 {fabric.matiere}</span>}
                    </div>

                    {fabric.pattern && (
                        <div style={{
                            background: '#e3f2fd',
                            color: '#1976d2',
                            padding: '0.5rem',
                            borderRadius: '4px',
                            fontSize: '0.9rem',
                            marginBottom: '0.5rem'
                        }}>
                            🔗 Prévu pour : <strong>{fabric.pattern.nom}</strong>
                        </div>
                    )}

                    {fabric.notes && (
                        <p style={{ fontSize: '0.9rem', color: '#555', marginTop: '0.5rem' }}>
                            📝 {fabric.notes}
                        </p>
                    )}

                    <div style={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: '0.5rem',
                        marginTop: '1rem',
                        paddingTop: '0.5rem',
                        borderTop: '1px dashed #eee'
                    }}>
                        <button
                            onClick={() => onEdit(fabric)}
                            style={{
                                background: 'transparent',
                                border: '1px solid #2196f3',
                                color: '#2196f3',
                                borderRadius: '4px',
                                padding: '0.25rem 0.5rem',
                                cursor: 'pointer'
                            }}
                        >
                            ✏️ Modifier
                        </button>
                        <button
                            onClick={() => {
                                if (window.confirm('Voulez-vous vraiment supprimer ce tissu ?')) {
                                    onDelete(fabric.id);
                                }
                            }}
                            style={{
                                background: 'transparent',
                                border: '1px solid #d32f2f',
                                color: '#d32f2f',
                                borderRadius: '4px',
                                padding: '0.25rem 0.5rem',
                                cursor: 'pointer'
                            }}
                        >
                            🗑️ Supprimer
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FabricList;
