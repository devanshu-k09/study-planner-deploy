import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Zap, BarChart2, BookOpen, Settings, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Sidebar = () => {
    const location = useLocation();
    const { logout, user } = useAuth();

    // Check if we are on landing page (public)
    if (location.pathname === '/') return null;

    const navItems = [
        { icon: <Home size={20} />, label: 'Dashboard', path: '/dashboard' },
        { icon: <Compass size={20} />, label: 'Planner', path: '/create-plan' },
        { icon: <BookOpen size={20} />, label: 'History', path: '/history' }, // Future
        { icon: <Zap size={20} />, label: 'Focus Mode', path: '/focus' }, // Future
        { icon: <BarChart2 size={20} />, label: 'Insights', path: '/insights' }, // Future
    ];

    return (
        <aside className="sidebar desktop-only">
            {/* Logo Area */}
            <div style={{ padding: '2rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, var(--primary), var(--primary-light))', borderRadius: '8px' }}></div>
                    <span style={{ fontSize: '1.2rem', fontWeight: '800', letterSpacing: '-0.5px' }}>Focusly</span>
                </div>
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1, padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.8rem',
                                padding: '0.8rem 1rem',
                                borderRadius: '12px',
                                textDecoration: 'none',
                                color: isActive ? 'white' : 'var(--text-muted)',
                                background: isActive ? 'var(--primary)' : 'transparent',
                                transition: 'all 0.2s',
                                fontWeight: isActive ? '600' : '400'
                            }}
                        >
                            {item.icon}
                            {item.label}
                        </Link>
                    )
                })}
            </nav>

            {/* User Profile */}
            <div style={{ padding: '1rem', borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                    <div style={{ padding: '0.4rem', background: 'var(--surface)', borderRadius: '50%' }}>
                        <User size={16} />
                    </div>
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name || 'User'}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Pro Plan</div>
                    </div>
                    <button onClick={logout} style={{ padding: '0.4rem', color: 'var(--text-muted)', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                        <LogOut size={16} />
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
