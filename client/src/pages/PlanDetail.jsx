import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Download, Mail, Trash2, ArrowLeft, Calendar, User, CheckCircle } from 'lucide-react';
import { FadeIn, SlideUp } from '../components/AnimatedComponents';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const PlanDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('schedule');
    const printRef = useRef();

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await fetch('http://localhost:5000/api/plans', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    const plans = await res.json();
                    const found = plans.find(p => p.id == id);
                    if (found) setPlan(found);
                    else alert('Plan not found');
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchPlan();
    }, [id]);

    const handleExportPDF = async () => {
        const element = printRef.current;
        const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#0f172a' });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Focusly_Plan_${plan.name}.pdf`);
    };

    const handleEmail = async () => {
        const token = localStorage.getItem('token');
        if (confirm('Send this plan to your email?')) {
            try {
                await fetch('http://localhost:5000/api/email-plan', {
                    method: 'POST',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                alert('Email sent successfully!');
            } catch (e) {
                alert('Failed to send email.');
            }
        }
    };

    if (loading) return <div className="flex-center" style={{ height: '80vh' }}><span className="spinner"></span></div>;
    if (!plan) return <div className="container">Plan not found.</div>;

    // Chart Data Preparation
    const pieData = (plan.subjects || []).map(item => ({ name: item.name, value: item.allocatedMinutes }));
    const COLORS = ['#6366f1', '#10b981', '#fbbf24', '#ef4444', '#8b5cf6'];

    return (
        <FadeIn>
            <div className="container">
                <button onClick={() => navigate('/dashboard')} className="secondary icon-btn" style={{ marginBottom: '1rem' }}>
                    <ArrowLeft size={16} /> Back to Dashboard
                </button>

                <div className="card" ref={printRef} style={{ background: '#1e293b' }}>
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                        <div>
                            <h1 className="title-gradient" style={{ margin: 0 }}>{plan.name}</h1>
                            <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                                <span className="flex-center" style={{ gap: '0.3rem' }}><Calendar size={14} /> {new Date(plan.createdAt).toLocaleDateString()}</span>
                                <span className="flex-center" style={{ gap: '0.3rem' }}><Clock size={14} /> {plan.totalHours} Hours</span>
                                {plan.examDate && <span className="flex-center" style={{ gap: '0.3rem', color: 'var(--primary-light)' }}>Exam: {plan.examDate}</span>}
                            </div>
                        </div>
                        <div className="no-print" style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="secondary icon-btn" onClick={handleExportPDF}><Download size={18} /> PDF</button>
                            <button className="secondary icon-btn" onClick={handleEmail}><Mail size={18} /> Email</button>
                        </div>
                    </div>

                    {/* Intelligence Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>

                        <div className="card" style={{ background: 'rgba(99, 102, 241, 0.1)', textAlign: 'center', padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Focus Score</h3>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-light)' }}>
                                {plan.intelligence?.focusScore || 85}
                            </div>
                        </div>

                        <div className="card" style={{ background: 'rgba(16, 185, 129, 0.1)', textAlign: 'center', padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Strategy</h3>
                            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#10b981' }}>
                                {plan.intelligence?.examStrategy || "Balanced"}
                            </div>
                        </div>

                        <div className="card" style={{ background: 'rgba(239, 68, 68, 0.1)', textAlign: 'center', padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Fatigue Risk</h3>
                            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: plan.intelligence?.fatigueRisk?.includes('High') ? '#ef4444' : '#10b981' }}>
                                {plan.intelligence?.fatigueRisk || "Low"}
                            </div>
                        </div>

                        <div className="card" style={{ background: 'rgba(251, 191, 36, 0.1)', textAlign: 'center', padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Time to Exam</h3>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fbbf24' }}>
                                {plan.intelligence?.daysUntilExam !== null ? `${plan.intelligence.daysUntilExam}d` : "N/A"}
                            </div>
                        </div>

                    </div>

                    {/* Tabs */}
                    <div className="tabs-header no-print">
                        <button className={`tab-btn ${activeTab === 'schedule' ? 'active' : ''}`} onClick={() => setActiveTab('schedule')}>Daily Schedule</button>
                        <button className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>Analytics</button>
                    </div>

                    <div style={{ minHeight: '300px' }}>
                        {activeTab === 'schedule' && (
                            <SlideUp>
                                <div className="schedule-list">
                                    {plan.schedule.map((slot, i) => (
                                        <div key={i} className={`schedule-item ${slot.type}`}>
                                            <div className="time-pill">{slot.startTime}</div>
                                            <div className="schedule-details">
                                                <div className="schedule-subject">{slot.subject}</div>
                                                <div className="schedule-duration">{slot.duration}m</div>
                                            </div>
                                            <div className="no-print">
                                                <CheckCircle size={18} color="var(--border)" style={{ cursor: 'pointer' }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </SlideUp>
                        )}

                        {activeTab === 'analytics' && (
                            <div className="flex-center" style={{ height: '300px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={pieData} cx="50%" cy="50%" innerRadius={80} outerRadius={100} paddingAngle={5} dataKey="value">
                                            {pieData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }} />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </FadeIn>
    );
};

export default PlanDetail;
