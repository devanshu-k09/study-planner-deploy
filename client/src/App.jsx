import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AnimatePresence, motion } from 'framer-motion';
import { Sun, Moon, LogOut, User as UserIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import './index.css';

// Components
import AuthModal from './components/AuthModal';
import Sidebar from './components/Sidebar';
import MobileNav from './components/MobileNav';

// Pages
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import StudyForm from './pages/StudyForm';
import PlanDetail from './pages/PlanDetail';
import FocusMode from './pages/FocusMode';
import Insights from './pages/Insights';

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();
    if (loading) return null;
    return isAuthenticated ? children : <Navigate to="/" />;
};

const Layout = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    // Landing Page Layout (No Sidebar)
    if (location.pathname === '/') {
        return <main>{children}</main>;
    }

    // App Layout
    return (
        <div className="app-layout" style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
            {isAuthenticated && <Sidebar />}

            <main style={{
                flex: 1,
                overflowY: 'auto',
                position: 'relative',
                padding: '0',
                background: 'var(--background)'
            }}>
                {children}
            </main>

            {isAuthenticated && <MobileNav />}
        </div>
    );
};

const AnimatedRoutes = () => {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageWrapper><LandingPage /></PageWrapper>} />
                <Route path="/dashboard" element={<ProtectedRoute><PageWrapper><Dashboard /></PageWrapper></ProtectedRoute>} />
                <Route path="/create-plan" element={<ProtectedRoute><PageWrapper><StudyForm /></PageWrapper></ProtectedRoute>} />
                <Route path="/plan/:id" element={<ProtectedRoute><PageWrapper><PlanDetail /></PageWrapper></ProtectedRoute>} />
                <Route path="/focus" element={<ProtectedRoute><PageWrapper><FocusMode /></PageWrapper></ProtectedRoute>} />
                <Route path="/insights" element={<ProtectedRoute><PageWrapper><Insights /></PageWrapper></ProtectedRoute>} />
            </Routes>
        </AnimatePresence>
    );
};

const PageWrapper = ({ children }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
    >
        {children}
    </motion.div>
);

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <Layout>
                    <AnimatedRoutes />
                </Layout>
            </Router>
        </AuthProvider>
    );
};

export default App;
