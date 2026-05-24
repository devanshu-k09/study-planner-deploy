import { FadeIn, SlideUp } from '../components/AnimatedComponents';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Insights = () => {
    const data = [
        { name: 'Mon', hours: 4 },
        { name: 'Tue', hours: 6 },
        { name: 'Wed', hours: 5 },
        { name: 'Thu', hours: 8 },
        { name: 'Fri', hours: 3 },
        { name: 'Sat', hours: 7 },
        { name: 'Sun', hours: 2 },
    ];

    return (
        <FadeIn>
            <div className="container">
                <h1 style={{ marginBottom: '2rem' }}>Insights</h1>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <div className="card">
                        <h3 style={{ marginBottom: '1rem' }}>Weekly Activity</h3>
                        <div style={{ height: '300px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                    <YAxis axisLine={false} tickLine={false} />
                                    <Tooltip cursor={{ fill: 'var(--surface)' }} contentStyle={{ background: 'white', border: '1px solid var(--border)', borderRadius: '8px' }} />
                                    <Bar dataKey="hours" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="card">
                        <h3 style={{ marginBottom: '1rem' }}>Subject Mastery</h3>
                        <div className="flex-center" style={{ height: '300px', flexDirection: 'column', color: 'var(--text-muted)' }}>
                            <p>Detailed subject analysis coming soon.</p>
                        </div>
                    </div>
                </div>
            </div>
        </FadeIn>
    );
};

export default Insights;
