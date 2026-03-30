// Trigger Vite HMR
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.scss';
import fabricIcon from '../../assets/fabric-icon.svg';
import patternIcon from '../../assets/pattern-icon.png';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="header">
            <div className="container header__content">
                <Link to="/" className="header__logo">
                    CoutureStock
                </Link>

                <nav className="header__nav">
                    {user ? (
                        <>
                            <Link to="/fabrics" className="header__link" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <img src={fabricIcon} alt="Icône Tissu" style={{ width: '20px', height: '20px', objectFit: 'contain' }} />
                                Tissus
                            </Link>
                            <Link to="/patterns" className="header__link" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <img src={patternIcon} alt="Icône Patron" style={{ width: '20px', height: '20px', objectFit: 'contain' }} />
                                Patrons
                            </Link>
                            <div className="header__user">
                                <Link to="/account" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span>👤 {user.prenom}</span>
                                </Link>
                                <button onClick={handleLogout} className="header__logout">
                                    Déconnexion
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="header__link">Connexion</Link>
                            <Link to="/register" className="header__link">Inscription</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
