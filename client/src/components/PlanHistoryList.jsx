import { motion } from 'framer-motion';
import { FileText, Trash2, Calendar, Clock, ArrowRight } from 'lucide-react';
import { HoverCard, FadeIn } from './AnimatedComponents';
import { useNavigate } from 'react-router-dom';

const PlanHistoryList = ({ plans, onDelete }) => {
    const navigate = useNavigate();

    if (!plans || plans.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                <p>No study plans yet. Create your first one!</p>
            </div>
        );
    }

    return (
        <div className="grid-responsive">
            {plans.map((plan, index) => (
                <HoverCard key={plan.id} className="glass-card" style={{ padding: '1.5rem', position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <div>
                            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>{plan.name}</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                <Calendar size={14} /> {new Date(plan.createdAt).toLocaleDateString()}
                            </div>
                        </div>
                        <button
                            className="danger icon-btn"
                            style={{ padding: '0.4rem', borderRadius: '50%' }}
                            onClick={(e) => { e.stopPropagation(); onDelete(plan.id); }}
                            title="Delete Plan"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem 0.8rem', borderRadius: '8px', fontSize: '0.9rem' }}>
                            <span style={{ color: 'var(--primary-light)', fontWeight: 'bold' }}>{plan.subjects.length}</span> Subjects
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem 0.8rem', borderRadius: '8px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <Clock size={14} /> {plan.totalHours} hrs
                        </div>
                    </div>

                    <button
                        style={{ width: '100%', justifyContent: 'center' }}
                        className="icon-btn"
                        onClick={() => navigate(`/plan/${plan.id}`)}
                    >
                        View Plan <ArrowRight size={16} />
                    </button>
                </HoverCard>
            ))}
        </div>
    );
};

export default PlanHistoryList;
