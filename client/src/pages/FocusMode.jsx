import { useState, useEffect } from 'react';
import { FadeIn, SlideUp } from '../components/AnimatedComponents';
import { Play, Pause, RotateCw } from 'lucide-react';

const FocusMode = () => {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(timeLeft => timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            alert("Focus session complete!");
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const toggleTimer = () => setIsActive(!isActive);
    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(25 * 60);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <FadeIn>
            <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
                <h1 style={{ marginBottom: '2rem' }}>Focus Mode</h1>

                <div className="card" style={{ maxWidth: '400px', margin: '0 auto', padding: '3rem' }}>
                    <div style={{ fontSize: '5rem', fontWeight: 'bold', fontFamily: 'monospace', marginBottom: '2rem' }}>
                        {formatTime(timeLeft)}
                    </div>

                    <div className="flex-center" style={{ gap: '1rem' }}>
                        <button className="primary" onClick={toggleTimer} style={{ width: '60px', height: '60px', borderRadius: '50%', padding: 0 }}>
                            {isActive ? <Pause size={24} /> : <Play size={24} />}
                        </button>
                        <button className="secondary" onClick={resetTimer} style={{ width: '60px', height: '60px', borderRadius: '50%', padding: 0 }}>
                            <RotateCw size={24} />
                        </button>
                    </div>

                    <p style={{ marginTop: '2rem', color: 'var(--text-muted)' }}>
                        {isActive ? "Stay focused. You got this." : "Ready to start your deep work session?"}
                    </p>
                </div>
            </div>
        </FadeIn>
    );
};

export default FocusMode;
