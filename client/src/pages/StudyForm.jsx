import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FadeIn, SlideUp } from '../components/AnimatedComponents';
import { Plus, Trash2, Calendar, BookOpen, Clock, Zap, Target, ArrowRight } from 'lucide-react';

const StudyForm = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    // Form State
    const [planDetails, setPlanDetails] = useState({
        title: '',
        examDate: '',
        timePreference: 'Morning',
        dailyFocusBlocks: 4, // 4 x 45mins = 3 hours
        energyLevel: 'High'
    });

    const [subjects, setSubjects] = useState([
        { name: '', difficulty: 3, importance: 3, weakness: 3, studyMode: 'Deep Work' }
    ]);

    const handleDetailsChange = (e) => {
        setPlanDetails({ ...planDetails, [e.target.name]: e.target.value });
    };

    const handleSubjectChange = (index, field, value) => {
        const newSubjects = [...subjects];
        newSubjects[index][field] = value;
        setSubjects(newSubjects);
    };

    const addSubject = () => {
        setSubjects([...subjects, { name: '', difficulty: 3, importance: 3, weakness: 3, studyMode: 'Deep Work' }]);
    };

    const removeSubject = (index) => {
        if (subjects.length > 1) {
            setSubjects(subjects.filter((_, i) => i !== index));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/generate-plan', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...planDetails,
                    subjects
                })
            });

            if (!response.ok) throw new Error('Failed to generate plan');

            const data = await response.json();
            navigate(`/plan/${data._id}`);
        } catch (error) {
            console.error('Error:', error);
            alert("Failed to generate plan. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <FadeIn>
            <div className="container" style={{ paddingBottom: '8rem' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>

                    {/* Header */}
                    <div style={{ margin: '3rem 0', textAlign: 'center' }}>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Design Your Focus</h1>
                        <p className="text-muted">Configure your intelligent study session.</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {/* Section 1: Core Details */}
                        <div className="card" style={{ marginBottom: '2rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Plan Name</label>
                                    <input
                                        type="text"
                                        name="title"
                                        placeholder="e.g. Finals Prep"
                                        value={planDetails.title}
                                        onChange={handleDetailsChange}
                                        required
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Target Exam Date</label>
                                    <input
                                        type="date"
                                        name="examDate"
                                        value={planDetails.examDate}
                                        onChange={handleDetailsChange}
                                        required
                                        style={{ fontFamily: 'inherit' }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Section 2: Preferences */}
                        <div className="card" style={{ marginBottom: '2rem' }}>
                            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Zap size={20} /> Study Preferences
                            </h3>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                                        Daily Focus Blocks (45m)
                                    </label>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <input
                                            type="range"
                                            min="1" max="12"
                                            value={planDetails.dailyFocusBlocks}
                                            onChange={(e) => setPlanDetails({ ...planDetails, dailyFocusBlocks: parseInt(e.target.value) })}
                                            style={{ flex: 1 }}
                                        />
                                        <span style={{ fontWeight: 'bold', minWidth: '3rem' }}>{planDetails.dailyFocusBlocks}x</span>
                                    </div>
                                    <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
                                        Total: {Math.floor(planDetails.dailyFocusBlocks * 0.75)}h {(planDetails.dailyFocusBlocks * 45) % 60}m
                                    </p>
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Peak Energy Time</label>
                                    <select
                                        name="timePreference"
                                        value={planDetails.timePreference}
                                        onChange={handleDetailsChange}
                                    >
                                        <option value="Morning">Morning (8AM - 12PM)</option>
                                        <option value="Afternoon">Afternoon (1PM - 5PM)</option>
                                        <option value="Night">Night (6PM - 10PM)</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Section 3: Subjects */}
                        <div className="card" style={{ marginBottom: '2rem' }}>
                            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <BookOpen size={20} /> Subjects
                            </h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {subjects.map((subject, index) => (
                                    <div key={index} style={{ padding: '1.5rem', border: '1px solid var(--border)', borderRadius: '8px', background: 'var(--surface)' }}>
                                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                                            <input
                                                type="text"
                                                placeholder="Subject Name (e.g. Physics)"
                                                value={subject.name}
                                                onChange={(e) => handleSubjectChange(index, 'name', e.target.value)}
                                                required
                                                style={{ flex: 1, fontWeight: '500' }}
                                            />
                                            {subjects.length > 1 && (
                                                <button type="button" onClick={() => removeSubject(index)} style={{ padding: '0.8rem', color: 'var(--danger)', borderColor: 'var(--danger)' }}>
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
                                            <div>
                                                <label style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>DIFFICULTY ({subject.difficulty}/5)</label>
                                                <input
                                                    type="range" min="1" max="5"
                                                    value={subject.difficulty}
                                                    onChange={(e) => handleSubjectChange(index, 'difficulty', parseInt(e.target.value))}
                                                />
                                            </div>
                                            <div>
                                                <label style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>IMPORTANCE ({subject.importance}/5)</label>
                                                <input
                                                    type="range" min="1" max="5"
                                                    value={subject.importance}
                                                    onChange={(e) => handleSubjectChange(index, 'importance', parseInt(e.target.value))}
                                                />
                                            </div>
                                            <div>
                                                <label style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>MODE</label>
                                                <select
                                                    value={subject.studyMode}
                                                    onChange={(e) => handleSubjectChange(index, 'studyMode', e.target.value)}
                                                    style={{ padding: '0.4rem', fontSize: '0.9rem' }}
                                                >
                                                    <option>Deep Work</option>
                                                    <option>Active Recall</option>
                                                    <option>Light Review</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button type="button" onClick={addSubject} className="secondary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
                                <Plus size={18} style={{ marginRight: '0.5rem' }} /> Add Another Subject
                            </button>
                        </div>

                        {/* Sticky Action Bar */}
                        <div style={{
                            position: 'fixed', bottom: '0', left: '0', right: '0',
                            background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)',
                            borderTop: '1px solid var(--border)', padding: '1rem',
                            display: 'flex', justifyContent: 'center', zIndex: 50
                        }}>
                            <div className="container" style={{ width: '100%', maxWidth: '800px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div className="mobile-hide">
                                    <span style={{ fontWeight: 'bold' }}>{subjects.length} Subjects</span>
                                    <span style={{ margin: '0 0.5rem', color: 'var(--border)' }}>|</span>
                                    <span style={{ color: 'var(--text-muted)' }}>~{Math.floor(planDetails.dailyFocusBlocks * 0.75)}h Study Time</span>
                                </div>
                                <button type="submit" className="primary" disabled={loading} style={{ padding: '0.8rem 2rem', fontSize: '1.1rem', width: '100%', maxWidth: '300px' }}>
                                    {loading ? 'Generating...' : <><Zap size={18} style={{ marginRight: '0.5rem' }} /> Generate AI Plan</>}
                                </button>
                            </div>
                        </div>

                    </form>
                </div>
            </div>
        </FadeIn>
    );
};

export default StudyForm;
