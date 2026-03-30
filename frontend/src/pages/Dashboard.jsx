// Trigger Vite HMR
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './Dashboard.scss';
import fabricIcon from '../assets/fabric-icon.svg';
import patternIcon from '../assets/pattern-icon.png';

const Dashboard = () => {
    const [stats, setStats] = useState({
        fabricsCount: 0,
        totalLength: 0,
        patternsCount: 0,
        inProgressCount: 0
    });

    useEffect(() => {
        // Fetch stats from backend
        const fetchStats = async () => {
            try {
                const [fabricsRes, patternsRes] = await Promise.all([
                    api.get('/fabrics'),
                    api.get('/patterns')
                ]);

                const fabricsData = fabricsRes.data;
                const patternsData = patternsRes.data;

                // Compute basic stats
                const totalLength = fabricsData.reduce((acc, current) => {
                    return acc + (current.length ? parseFloat(current.length) : 0);
                }, 0);

                setStats({
                    fabricsCount: fabricsData.length,
                    totalLength: totalLength,
                    patternsCount: patternsData.length,
                    inProgressCount: 0 // Mock, since we don't have "in progress" logic yet
                });
            } catch (err) {
                console.error("Erreur chargement des stats:", err);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="dashboard-page">
            <header>
                <h1 data-purpose="app-title">Tableau de Bord Couture</h1>
            </header>

            <main>
                {/* Stats Section */}
                <section className="stats-section" aria-label="Statistiques de couture">
                    <div className="grid">
                        {/* Fabric Stock Card */}
                        <Link to="/fabrics" className="stat-card" data-purpose="fabric-stats-card">
                            <div className="icon-container fabric" style={{ backgroundColor: '#DAE8EE' }}>
                                <img src={fabricIcon} alt="Icône Tissu" style={{ width: '60%', height: '60%', objectFit: 'contain' }} />
                            </div>
                            <h2>Tissu</h2>
                            <div className="stats-info">
                                <p>Total: {stats.totalLength} mètres</p>
                                <p>{stats.fabricsCount} pièces</p>
                            </div>
                        </Link>

                        {/* Patterns Card */}
                        <Link to="/patterns" className="stat-card" data-purpose="pattern-stats-card">
                            <div className="icon-container pattern" style={{ backgroundColor: '#FCE4EC' }}>
                                <img src={patternIcon} alt="Icône Patron" style={{ width: '60%', height: '60%', objectFit: 'contain' }} />
                            </div>
                            <h2>Patrons</h2>
                            <div className="stats-info">
                                <p>{stats.patternsCount} Patrons</p>
                                {stats.patternsCount > 0 && <p>{stats.inProgressCount} en cours</p>}
                            </div>
                        </Link>
                    </div>
                </section>

                {/* Inspiration Section */}
                <section className="inspiration-section" aria-label="Inspiration Récente">
                    <div className="section-header">
                        <h3>Inspiration Récente</h3>
                        <button className="btn-more" aria-label="Voir plus d'inspiration">Voir plus</button>
                    </div>

                    <div className="horizontal-scroller" data-purpose="horizontal-scroller">
                        {/* Using colorful gradients as placeholders since we removed images */}
                        <div className="inspiration-item">
                            <div className="image-container" style={{ background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)' }}>
                            </div>
                            <p>Robe d'Été Floral</p>
                        </div>

                        <div className="inspiration-item">
                            <div className="image-container" style={{ background: 'linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%)' }}>
                            </div>
                            <p>Collection Printemps</p>
                        </div>

                        <div className="inspiration-item">
                            <div className="image-container" style={{ background: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)' }}>
                            </div>
                            <p>Sewing Printemps</p>
                        </div>

                        <div className="inspiration-item">
                            <div className="image-container" style={{ background: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)' }}>
                            </div>
                            <p>Collection Printemps</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Dashboard;
