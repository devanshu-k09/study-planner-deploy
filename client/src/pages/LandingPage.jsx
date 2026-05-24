import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FadeIn, SlideUp } from '../components/AnimatedComponents';
import { ArrowRight, CheckCircle, Smartphone, Calendar, PieChart, BookOpen, Menu, X } from 'lucide-react';
import AuthModal from '../components/AuthModal';

const LandingPage = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const [showAuth, setShowAuth] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Navigation Bar
    const Navbar = () => (
        <nav className="navbar">
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    {/* Logo */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.2rem' }}>
                        <div style={{ width: '24px', height: '24px', background: 'black', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'monospace' }}>F</div>
                        Focusly
                    </div>
                    {/* Desktop Links */}
                    <div className="mobile-hide" style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        <a href="#" style={{ textDecoration: 'none', color: 'inherit' }} className="hover:text-black">Product</a>
                        <a href="#" style={{ textDecoration: 'none', color: 'inherit' }} className="hover:text-black">Solutions</a>
                        <a href="#" style={{ textDecoration: 'none', color: 'inherit' }} className="hover:text-black">Resources</a>
                        <a href="#" style={{ textDecoration: 'none', color: 'inherit' }} className="hover:text-black">Pricing</a>
                    </div>
                </div>

                <div className="mobile-hide" style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                    {isAuthenticated ? (
                        <button className="primary" onClick={() => navigate('/dashboard')}>
                            Open Planner
                        </button>
                    ) : (
                        <>
                            <button className="secondary" onClick={() => setShowAuth(true)}>Log in</button>
                            <button className="primary" onClick={() => setShowAuth(true)}>Get Focusly free</button>
                        </>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <div className="mobile-only" style={{ display: 'none' }}>
                    <button className="icon-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
        </nav>
    );

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <Navbar />

            {/* Hero Section */}
            <header style={{ textAlign: 'center', padding: '6rem 1rem 8rem', maxWidth: '900px', margin: '0 auto' }}>
                <FadeIn>
                    <h1 className="hero-headline">Study Planner</h1>
                    <p style={{ fontSize: '1.5rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2rem', lineHeight: '1.4' }}>
                        Plan smarter. Study better. Stay consistent.<br />
                        The all-in-one workspace for your academic success.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', alignItems: 'center' }}>
                        {isAuthenticated ? (
                            <button className="primary" style={{ padding: '0.8rem 1.5rem', fontSize: '1.1rem' }} onClick={() => navigate('/dashboard')}>
                                Open Dashboard <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                            </button>
                        ) : (
                            <>
                                <button className="primary" style={{ padding: '0.8rem 1.5rem', fontSize: '1.1rem' }} onClick={() => setShowAuth(true)}>
                                    Start Planning
                                </button>
                                <button className="secondary" style={{ padding: '0.8rem 1.5rem', fontSize: '1.1rem' }}>
                                    See how it works
                                </button>
                            </>
                        )}
                    </div>
                </FadeIn>

                {/* Hero Image / Preview Mockup placeholder */}
                <SlideUp delay={0.2}>
                    <div style={{ marginTop: '5rem', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)' }}>
                        <div style={{ background: '#f7f7f5', padding: '0.8rem', borderBottom: '1px solid var(--border)', display: 'flex', gap: '0.5rem' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#e5e5e5' }}></div>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#e5e5e5' }}></div>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#e5e5e5' }}></div>
                        </div>
                        <div style={{ background: 'white', padding: '3rem', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                            [Interactive Planner Preview]
                        </div>
                    </div>
                </SlideUp>
            </header>

            {/* Feature Cards (Replacing Templates) */}
            <section style={{ padding: '4rem 1rem 8rem', background: 'var(--surface)' }}>
                <div className="container">
                    <div style={{ marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Everything you need directly.</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>No more template hunting. Focusly creates the perfect plan for you.</p>
                    </div>

                    <div className="features-grid">
                        <div className="card">
                            <BookOpen size={28} style={{ marginBottom: '1rem', color: 'var(--text)' }} />
                            <h3>Smart Study Planning</h3>
                            <p className="text-muted" style={{ marginTop: '0.5rem' }}>Auto-generates schedules based on your exams and weak areas.</p>
                        </div>
                        <div className="card">
                            <Calendar size={28} style={{ marginBottom: '1rem', color: 'var(--text)' }} />
                            <h3>Exam Preparation</h3>
                            <p className="text-muted" style={{ marginTop: '0.5rem' }}>Countdown tracking and "Cram Mode" for last-minute revision.</p>
                        </div>
                        <div className="card">
                            <PieChart size={28} style={{ marginBottom: '1rem', color: 'var(--text)' }} />
                            <h3>Progress Analytics</h3>
                            <p className="text-muted" style={{ marginTop: '0.5rem' }}>Visualize your focus distribution and subject mastery.</p>
                        </div>
                        <div className="card">
                            <Smartphone size={28} style={{ marginBottom: '1rem', color: 'var(--text)' }} />
                            <h3>Mobile Access</h3>
                            <p className="text-muted" style={{ marginTop: '0.5rem' }}>Take your plan anywhere with our optimized mobile view.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{ borderTop: '1px solid var(--border)', padding: '4rem 1rem', background: 'white' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <div>
                        <div style={{ fontWeight: 'bold', color: 'var(--text)', marginBottom: '0.5rem' }}>Focusly</div>
                        <p>© 2026 Focusly Inc.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '2rem' }}>
                        <a href="#" style={{ textDecoration: 'none', color: 'inherit' }}>Privacy</a>
                        <a href="#" style={{ textDecoration: 'none', color: 'inherit' }}>Terms</a>
                        <a href="#" style={{ textDecoration: 'none', color: 'inherit' }}>Twitter</a>
                    </div>
                </div>
            </footer>

            <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
        </div>
    );
};

export default LandingPage;
