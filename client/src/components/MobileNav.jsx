import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, PlusCircle, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const MobileNav = () => {
    const location = useLocation();

    // Hide on Landing Page
    if (location.pathname === '/') return null;

    const navItems = [
        { icon: <Home size={22} />, label: 'Home', path: '/dashboard' },
        { icon: <Compass size={22} />, label: 'Plan', path: '/create-plan' },
        { icon: <Settings size={22} />, label: 'Settings', path: '/settings' },
    ];

    return (
        <nav className="mobile-only" style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'var(--surface)',
            borderTop: '1px solid var(--border)',
            padding: '1rem',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            backdropFilter: 'blur(12px)'
        }}>
            {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                    <Link
                        key={item.path}
                        to={item.path}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.3rem',
                            textDecoration: 'none',
                            color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                            fontSize: '0.7rem',
                            fontWeight: isActive ? '600' : '400'
                        }}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </Link>
                )
            })}
        </nav>
    );
};

export default MobileNav;
