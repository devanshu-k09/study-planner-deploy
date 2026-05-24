import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { X, User, Mail, Lock, AlertCircle } from 'lucide-react';

const AuthModal = ({ isOpen, onClose }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const res = isLogin
            ? await login(email, password)
            : await register(name, email, password);

        setLoading(false);
        if (res.success) {
            onClose();
            navigate('/dashboard');
        } else {
            setError(res.error);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div style={{
                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)',
                backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex',
                alignItems: 'center', justifyContent: 'center'
            }}>
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="card"
                    style={{
                        width: '100%',
                        maxWidth: '400px',
                        padding: '2.5rem',
                        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
                        position: 'relative',
                        background: 'white'
                    }}
                >
                    <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', padding: 0 }}>
                        <X size={20} color="var(--text-muted)" />
                    </button>

                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', margin: 0 }}>
                            {isLogin ? 'Welcome back' : 'Create account'}
                        </h2>
                        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.95rem' }}>
                            {isLogin ? 'Enter your details to access your planner.' : 'Start your focused journey today.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {!isLogin && (
                            <div style={{ position: 'relative' }}>
                                <User size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem' }} />
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    style={{ paddingLeft: '2.8rem' }}
                                    required
                                />
                            </div>
                        )}

                        <div style={{ position: 'relative' }}>
                            <Mail size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem' }} />
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={{ paddingLeft: '2.8rem' }}
                                required
                            />
                        </div>

                        <div style={{ position: 'relative' }}>
                            <Lock size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem' }} />
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{ paddingLeft: '2.8rem' }}
                                required
                            />
                        </div>

                        {error && (
                            <motion.div
                                initial={{ x: -5 }} animate={{ x: 0 }}
                                style={{ color: 'var(--danger)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#fef2f2', padding: '0.5rem', borderRadius: '6px' }}
                            >
                                <AlertCircle size={16} /> {error}
                            </motion.div>
                        )}

                        <button type="submit" className="primary" disabled={loading} style={{ marginTop: '0.5rem', width: '100%', padding: '0.8rem' }}>
                            {loading ? <span className="spinner"></span> : (isLogin ? 'Log in' : 'Sign up')}
                        </button>
                    </form>

                    <div style={{ marginTop: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        {isLogin ? "New to Focusly? " : "Already have an account? "}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text)', boxShadow: 'none', display: 'inline', fontWeight: '600' }}
                        >
                            {isLogin ? 'Sign up' : 'Log in'}
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default AuthModal;
