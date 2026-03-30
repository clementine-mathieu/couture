// Trigger Vite HMR
import patternIcon from '../../assets/pattern-icon.png';

const PatternList = ({ patterns, onEdit, onDelete }) => {
    if (!patterns.length) {
        return <p style={{ color: '#666', fontStyle: 'italic' }}>Aucun patron enregistré.</p>;
    }

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {patterns.map((pattern) => (
                <div key={pattern.id} style={{
                    background: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                        <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <img src={patternIcon} alt="Icône Patron" style={{ width: '22px', height: '22px', objectFit: 'contain' }} />
                            {pattern.nom}
                        </h3>
                        <div style={{ display: 'flex', gap: '0.25rem' }}>
                            {pattern.format_pdf && <span title="PDF" style={{ fontSize: '1.2rem' }}>📄</span>}
                            {pattern.format_pochette && <span title="Pochette" style={{ fontSize: '1.2rem' }}>📦</span>}
                        </div>
                    </div>

                    {pattern.tags && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                            {pattern.tags.split(',').map((tag, idx) => (
                                <span key={idx} style={{
                                    background: '#f0f0f0',
                                    padding: '0.25rem 0.5rem',
                                    borderRadius: '12px',
                                    fontSize: '0.8rem',
                                    color: '#666'
                                }}>
                                    #{tag.trim()}
                                </span>
                            ))}
                        </div>
                    )}

                    {pattern.notes && (
                        <p style={{ fontSize: '0.9rem', color: '#555', marginTop: '0.5rem' }}>
                            📝 {pattern.notes}
                        </p>
                    )}

                    {pattern.fabrics && pattern.fabrics.length > 0 && (
                        <div style={{ marginTop: '1rem', borderTop: '1px solid #eee', paddingTop: '0.5rem' }}>
                            <small style={{ color: '#888' }}>Tissus utilisés :</small>
                            <ul style={{ paddingLeft: '1.2rem', margin: '0.25rem 0 0 0', fontSize: '0.9rem' }}>
                                {pattern.fabrics.map(f => (
                                    <li key={f.id}>{f.nom}</li>
                                ))}
                            </ul>
                        </div>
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
                            onClick={() => onEdit(pattern)}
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
                                if (window.confirm('Voulez-vous vraiment supprimer ce patron ?')) {
                                    onDelete(pattern.id);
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

export default PatternList;
