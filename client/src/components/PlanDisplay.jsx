import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Download, RefreshCw, AlertTriangle, Calendar, Clock, BarChart2 } from 'lucide-react';
import { FadeIn, SlideUp, HoverCard } from './AnimatedComponents';

const PlanDisplay = ({ plan, onReset }) => {
    const [activeTab, setActiveTab] = useState('daily');

    const getStatusColor = (status) => {
        switch (status) {
            case 'Very Weak':
                return 'var(--error)';
            case 'Strong':
                return 'var(--success)';
            default:
                return '#fbbf24';
        }
    };

    const pieData = (plan.plan || []).map(item => ({
        name: item.subject,
        value: item.allocatedMinutes
    }));

    const COLORS = ['#6366f1', '#10b981', '#fbbf24', '#ef4444', '#8b5cf6', '#ec4899', '#f97316'];

    const barData = (plan.plan || []).map(item => ({
        name: item.subject,
        Weakness: item.weakness,
        Hours: Number(item.weeklyHours || 0)
    }));

    const tabs = [
        { id: 'daily', label: 'Daily Schedule', icon: <Clock size={16} /> },
        { id: 'weekly', label: 'Weekly Plan', icon: <Calendar size={16} /> },
        { id: 'analytics', label: 'Analytics', icon: <BarChart2 size={16} /> }
    ];

    return (
        <FadeIn>
            <div className="card" style={{ maxWidth: '1000px', margin: '0 auto', background: 'rgba(30, 41, 59, 0.7)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <h2 className="title-gradient" style={{ margin: 0, fontSize: '1.8rem' }}>Study Dashboard</h2>
                    <div className="no-print" style={{ display: 'flex', gap: '0.8rem' }}>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="secondary icon-btn"
                            onClick={() => window.print()}
                            title="Export PDF"
                        >
                            <Download size={18} /> Export
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="secondary icon-btn"
                            onClick={onReset}
                            title="New Plan"
                        >
                            <RefreshCw size={18} /> Reset
                        </motion.button>
                    </div>
                </div>

                {/* Suggestions Banner */}
                {plan.suggestions && plan.suggestions.length > 0 && (
                    <SlideUp>
                        <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {plan.suggestions.map((sug, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: idx * 0.1 }}
                                    style={{
                                        background: 'rgba(99, 102, 241, 0.1)',
                                        borderLeft: '4px solid #818cf8',
                                        padding: '1rem',
                                        borderRadius: '0 8px 8px 0',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.8rem'
                                    }}
                                >
                                    <AlertTriangle size={18} color="#818cf8" />
                                    <span>{sug.text}</span>
                                </motion.div>
                            ))}
                        </div>
                    </SlideUp>
                )}

                {/* Summary Cards */}
                <div className="grid-responsive" style={{ marginBottom: '2rem' }}>
                    {plan.plan.map((item, index) => (
                        <HoverCard key={index} className="glass-card compact">
                            <div style={{ padding: '0.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                    <strong style={{ fontSize: '1.1rem' }}>{item.subject}</strong>
                                    <span className={`status-badge ${item.status.replace(' ', '-').toLowerCase()}`}>
                                        {item.status}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Allocated</div>
                                    <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--primary-light)' }}>
                                        {item.allocatedTime}
                                    </div>
                                </div>
                                <div className="progress-bar-bg" style={{ marginTop: '0.8rem' }}>
                                    <motion.div
                                        className="progress-bar-fill"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(item.allocatedMinutes / 60) * 10}%` }} // Approximate scale
                                        transition={{ duration: 1, delay: 0.5 }}
                                    />
                                </div>
                            </div>
                        </HoverCard>
                    ))}
                </div>

                {/* Tabs Header */}
                <div className="tabs-header no-print">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.icon} {tab.label}
                            {activeTab === tab.id && (
                                <motion.div className="tab-indicator" layoutId="activeTab" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="tab-content" style={{ minHeight: '400px' }}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            {activeTab === 'daily' && plan.schedule && (
                                <div className="schedule-list">
                                    {plan.schedule.map((slot, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className={`schedule-item ${slot.type}`}
                                        >
                                            <div className="time-pill">{slot.startTime}</div>
                                            <div className="schedule-details">
                                                <div className="schedule-subject">{slot.subject}</div>
                                                <div className="schedule-duration">{slot.duration}m</div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'weekly' && plan.weeklySchedule && (
                                <div className="weekly-grid">
                                    {plan.weeklySchedule.map((day, dIdx) => (
                                        <motion.div
                                            key={dIdx}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: dIdx * 0.1 }}
                                            className="day-card"
                                        >
                                            <div className="day-header">{day.day}</div>
                                            <div className="day-sessions">
                                                {day.sessions.length > 0 ? day.sessions.map((sess, sIdx) => (
                                                    <div key={sIdx} className={`session-chip ${sess.status === 'Very Weak' ? 'priority' : ''}`}>
                                                        {sess.subject} <span style={{ opacity: 0.6 }}>({sess.duration}m)</span>
                                                    </div>
                                                )) : (
                                                    <div className="empty-day">Rest Day 😴</div>
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'analytics' && (
                                <div className="analytics-dashboard">
                                    <div className="chart-card">
                                        <h3>Time Distribution</h3>
                                        <div style={{ height: '300px' }}>
                                            <ResponsiveContainer width="100%" height="100%">
                                                <PieChart>
                                                    <Pie
                                                        data={pieData}
                                                        cx="50%"
                                                        cy="50%"
                                                        innerRadius={60}
                                                        outerRadius={80}
                                                        paddingAngle={5}
                                                        dataKey="value"
                                                    >
                                                        {pieData.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }} />
                                                    <Legend />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    <div className="chart-card">
                                        <h3>Weakness Analysis</h3>
                                        <div style={{ height: '300px' }}>
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart data={barData}>
                                                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                                                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
                                                    <YAxis yAxisId="left" stroke="#8b5cf6" fontSize={12} />
                                                    <YAxis yAxisId="right" orientation="right" stroke="#ef4444" fontSize={12} />
                                                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }} />
                                                    <Bar yAxisId="left" dataKey="Hours" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                                    <Bar yAxisId="right" dataKey="Weakness" fill="#ef4444" radius={[4, 4, 0, 0]} />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </FadeIn>
    );
};

export default PlanDisplay;
