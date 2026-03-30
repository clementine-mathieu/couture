import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        prenom: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [passwordCriteria, setPasswordCriteria] = useState({
        length: false,
        number: false,
        upper: false,
        lower: false,
        special: false
    });

    const { register } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const { password } = formData;
        setPasswordCriteria({
            length: password.length >= 8,
            number: /\d/.test(password),
            upper: /[A-Z]/.test(password),
            lower: /[a-z]/.test(password),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
        });
    }, [formData.password]);

    const isPasswordValid = Object.values(passwordCriteria).every(Boolean);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!isPasswordValid) {
            setError('Le mot de passe ne respecte pas tous les critères de sécurité.');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Les mots de passe ne correspondent pas');
            return;
        }

        try {
            await register(formData.prenom, formData.email, formData.password);
            navigate('/fabrics');
        } catch (err) {
            setError(err.response?.data?.error || 'Erreur lors de l\'inscription');
        }
    };

    return (
        <div className="container" style={{ maxWidth: '400px', marginTop: '2rem' }}>
            <h2>Inscription</h2>
            {error && <div style={{ color: 'red', marginBottom: '1rem', padding: '0.5rem', background: '#ffebee', borderRadius: '4px' }}>{error}</div>}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                    <label>Prénom</label>
                    <input
                        type="text"
                        value={formData.prenom}
                        onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                        required
                        style={{ width: '100%', padding: '0.5rem' }}
                    />
                </div>
                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        style={{ width: '100%', padding: '0.5rem' }}
                    />
                </div>
                <div>
                    <label>Mot de passe</label>
                    <input
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                        style={{ width: '100%', padding: '0.5rem' }}
                    />

                    <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', background: '#f5f5f5', padding: '0.5rem', borderRadius: '4px' }}>
                        <p style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>Critères de sécurité :</p>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <li style={{ color: passwordCriteria.length ? 'green' : '#666' }}>
                                {passwordCriteria.length ? '✅' : '❌'} Min. 8 caractères
                            </li>
                            <li style={{ color: passwordCriteria.number ? 'green' : '#666' }}>
                                {passwordCriteria.number ? '✅' : '❌'} Au moins un chiffre
                            </li>
                            <li style={{ color: passwordCriteria.upper ? 'green' : '#666' }}>
                                {passwordCriteria.upper ? '✅' : '❌'} Au moins une majuscule
                            </li>
                            <li style={{ color: passwordCriteria.lower ? 'green' : '#666' }}>
                                {passwordCriteria.lower ? '✅' : '❌'} Au moins une minuscule
                            </li>
                            <li style={{ color: passwordCriteria.special ? 'green' : '#666' }}>
                                {passwordCriteria.special ? '✅' : '❌'} Caractère spécial (!@#$...)
                            </li>
                        </ul>
                    </div>
                </div>
                <div>
                    <label>Confirmer le mot de passe</label>
                    <input
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        required
                        style={{ width: '100%', padding: '0.5rem' }}
                    />
                </div>
                <button
                    type="submit"
                    disabled={!isPasswordValid}
                    style={{
                        padding: '0.5rem',
                        background: isPasswordValid ? '#e91e63' : '#ccc',
                        color: 'white',
                        border: 'none',
                        cursor: isPasswordValid ? 'pointer' : 'not-allowed'
                    }}
                >
                    S'inscrire
                </button>
            </form>
            <p style={{ marginTop: '1rem' }}>
                Déjà un compte ? <Link to="/login">Se connecter</Link>
            </p>
        </div>
    );
};

export default Register;
