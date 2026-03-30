import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Header from './components/Layout/Header';
import Login from './pages/Login';
import Register from './pages/Register';
import Fabrics from './pages/Fabrics';
import Patterns from './pages/Patterns';
import Account from './pages/Account';
import Dashboard from './pages/Dashboard';

// Composant pour protéger les routes privées
const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

const Home = () => (
  <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
    <h1 style={{ color: '#e91e63', fontSize: '2.5rem', marginBottom: '1rem' }}>CoutureStock</h1>
    <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '0 auto 2rem' }}>
      Gérez facilement votre collection de tissus et vos patrons de couture au même endroit.
    </p>
    <div style={{ display: 'flex', gap: '1rem', justifyItems: 'center', justifyContent: 'center' }}>
      <RegisterLink />
    </div>
  </div>
);

const RegisterLink = () => {
  const { user } = useAuth();
  if (user) return null;
  return (
    <a href="/register" style={{
      display: 'inline-block',
      padding: '0.75rem 1.5rem',
      background: '#e91e63',
      color: 'white',
      borderRadius: '4px',
      textDecoration: 'none',
      fontWeight: 'bold'
    }}>Commencer maintenant</a>
  );
};

function App() {
  const { user } = useAuth();
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={
          user ? <Dashboard /> : <Home />
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/fabrics" element={
          <PrivateRoute>
            <Fabrics />
          </PrivateRoute>
        } />

        <Route path="/patterns" element={
          <PrivateRoute>
            <Patterns />
          </PrivateRoute>
        } />

        <Route path="/account" element={
          <PrivateRoute>
            <Account />
          </PrivateRoute>
        } />
      </Routes>
    </>
  );
}

export default App;
