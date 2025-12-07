import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div style={{ textAlign: 'center', paddingTop: '4rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, #9d4edd, #48cae4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Turn Ideas into Scripts <br /> Instantly with AI
                </h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2rem' }}>
                    Create professional videos, ads, and story scripts in seconds.
                    Stop staring at a blank page and start creating.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/generator" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                        Start Creating Free
                    </Link>
                    <a href="#features" className="btn btn-secondary">Learn More</a>
                </div>
            </div>

            <div style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', padding: '0 2rem' }}>
                <div className="glass-card">
                    <h3>🎬 YouTube & Shorts</h3>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Perfectly structured scripts with hook, intro, and beats.</p>
                </div>
                <div className="glass-card">
                    <h3>📢 Ad Copy</h3>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>High-converting script templates for social media ads.</p>
                </div>
                <div className="glass-card">
                    <h3>📖 Storytelling</h3>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Engaging narrative scripts for creative projects.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
