import React from 'react';

const TemplatePicker = ({ selectedTemplate, setSelectedTemplate }) => {
    const templates = [
        { id: 'YouTube', icon: '📹', label: 'YouTube Video' },
        { id: 'Shorts', icon: '📱', label: 'Shorts/TikTok' },
        { id: 'Ad Script', icon: '📢', label: 'Ad Copy' },
        { id: 'Movie Scene', icon: '🎬', label: 'Movie Scene' },
        { id: 'Explainer', icon: '🎓', label: 'Explainer' },
        { id: 'Story', icon: '📖', label: 'Story' },
        { id: 'Custom', icon: '✨', label: 'Custom' },
    ];

    return (
        <div style={{ marginBottom: '2rem' }}>
            <label className="label" style={{ marginBottom: '1rem' }}>Choose Template</label>
            <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                {templates.map(t => (
                    <button
                        key={t.id}
                        onClick={() => setSelectedTemplate(t.id)}
                        style={{
                            flex: '0 0 auto',
                            background: selectedTemplate === t.id ? 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))' : 'var(--glass)',
                            border: '1px solid hsla(255, 255, 255, 0.1)',
                            borderRadius: '12px',
                            padding: '1rem 1.5rem',
                            color: 'var(--text-main)',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.5rem',
                            minWidth: '100px'
                        }}
                    >
                        <span style={{ fontSize: '1.5rem' }}>{t.icon}</span>
                        <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{t.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TemplatePicker;
