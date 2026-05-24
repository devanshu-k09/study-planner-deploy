import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Plus, BarChart3, Clock, BookOpen } from 'lucide-react';
import { FadeIn, SlideUp } from '../components/AnimatedComponents';
import PlanHistoryList from '../components/PlanHistoryList';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ totalPlans: 0, totalHours: 0, activeSubjects: 0 });

    const fetchPlans = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/plans', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setPlans(data);

                // Calculate Stats
                const totalHrs = data.reduce((acc, p) => acc + Number(p.totalHours), 0);
                const totalSubjs = data.reduce((acc, p) => acc + p.subjects.length, 0);
                setStats({ totalPlans: data.length, totalHours: totalHrs, activeSubjects: totalSubjs });
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPlans();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this plan?')) return;

        try {
            const token = localStorage.getItem('token');
            await fetch(`http://localhost:5000/api/plans/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            fetchPlans(); // Refresh
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <div className="flex-center" style={{ height: '80vh' }}><span className="spinner"></span></div>;

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            <FadeIn>
                {/* Header Section */}
                <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                    <h1 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                        Welcome back, {user?.name.split(' ')[0]}
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                        Ready to focus? You have {plans.length} active study plans.
                    </p>
                </div>

                {/* Stats Grid */}
                <SlideUp delay={0.1}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                        {[
                            { label: 'Total Hours Planned', value: stats.totalHours, icon: <Clock color="#818cf8" /> },
                            { label: 'Study Plans', value: stats.totalPlans, icon: <BookOpen color="#34d399" /> },
                            { label: 'Active Subjects', value: stats.activeSubjects, icon: <BarChart3 color="#f472b6" /> }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="glass-card"
                                style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
                            >
                                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.8rem', borderRadius: '12px' }}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stat.value}</div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{stat.label}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </SlideUp>

                {/* Actions Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ margin: 0 }}>Recent Plans</h2>
                    <button onClick={() => navigate('/create-plan')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Plus size={20} /> Create New Plan
                    </button>
                </div>

                {/* Plan History */}
                <SlideUp delay={0.2}>
                    <PlanHistoryList plans={plans} onDelete={handleDelete} />
                </SlideUp>
            </FadeIn>
        </div>
    );
};

export default Dashboard;
