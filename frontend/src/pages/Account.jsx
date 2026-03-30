import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Account = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Password state
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: ''
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Password criteria for visual feedback
    const isPasswordValid = (pwd) => {
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/.test(pwd);
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (passwordData.newPassword !== passwordData.confirmNewPassword) {
            setError('Les nouveaux mots de passe ne correspondent pas.');
            return;
        }

        if (!isPasswordValid(passwordData.newPassword)) {
            setError('Le mot de passe ne respecte pas les critères de sécurité.');
            return;
        }

        setLoading(true);
        try {
            await api.put('/auth/password', {
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword
            });
            setMessage('Mot de passe mis à jour avec succès !');
            setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
        } catch (err) {
            setError(err.response?.data?.error || 'Erreur lors de la mise à jour du mot de passe');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteAccount = async () => {
        if (window.confirm('ATTENTION: Cette action est irréversible. Toutes vos données (tissus, patrons) seront définitivement effacées. Voulez-vous continuer ?')) {
            try {
                await api.delete('/auth/delete');
                logout();
                navigate('/');
            } catch (err) {
                alert('Erreur lors de la suppression du compte : ' + (err.response?.data?.error || 'Erreur serveur'));
            }
        }
    };

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            <h2>Mon Compte</h2>
            <div className="card" style={{ marginBottom: '2rem', padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3>Informations personnelles</h3>
                <p><strong>Nom :</strong> {user?.prenom}</p>
                <p><strong>Email :</strong> {user?.email}</p>
            </div>

            <div className="card" style={{ marginBottom: '2rem', padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3>Modifier le mot de passe</h3>
                {message && <div style={{ color: 'green', marginBottom: '1rem', padding: '0.5rem', background: '#e8f5e9', borderRadius: '4px' }}>{message}</div>}
                {error && <div style={{ color: 'red', marginBottom: '1rem', padding: '0.5rem', background: '#ffebee', borderRadius: '4px' }}>{error}</div>}

                <form onSubmit={handlePasswordChange} style={{ display: 'grid', gap: '1rem', maxWidth: '400px' }}>
                    <div>
                        <label>Mot de passe actuel</label>
                        <input
                            type="password"
                            value={passwordData.currentPassword}
                            onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                            required
                            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
                        />
                    </div>
                    <div>
                        <label>Nouveau mot de passe</label>
                        <input
                            type="password"
                            value={passwordData.newPassword}
                            onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                            required
                            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
                        />
                        <small style={{ color: '#666', marginTop: '0.25rem', display: 'block' }}>
                            Min 8 caractères, majuscule, minuscule, chiffre, caractère spécial.
                        </small>
                    </div>
                    <div>
                        <label>Confirmer le nouveau mot de passe</label>
                        <input
                            type="password"
                            value={passwordData.confirmNewPassword}
                            onChange={(e) => setPasswordData({ ...passwordData, confirmNewPassword: e.target.value })}
                            required
                            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        style={{ padding: '0.75rem', background: '#2196f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                        {loading ? 'Mise à jour...' : 'Mettre à jour le mot de passe'}
                    </button>
                </form>
            </div>

            <div className="card" style={{ padding: '1.5rem', background: '#ffebee', borderRadius: '8px', border: '1px solid #ffcdd2' }}>
                <h3 style={{ color: '#d32f2f' }}>Zone de danger</h3>
                <p style={{ marginBottom: '1rem' }}>La suppression du compte est définitive et entraînera la perte de toutes vos données.</p>
                <button
                    onClick={handleDeleteAccount}
                    style={{ padding: '0.75rem', background: '#d32f2f', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Supprimer mon compte
                </button>
            </div>
        </div>
    );
};

export default Account;
