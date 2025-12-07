import React from 'react';

const ControlPanel = ({ options, setOptions }) => {
    const tones = ['Funny', 'Serious', 'Professional', 'Sarcastic', 'Dramatic', 'Inspirational'];
    const lengths = ['Short (30s)', 'Medium (1-2m)', 'Long (3m+)'];
    const languages = ['English', 'Spanish', 'French', 'German', 'Portuguese', 'Hindi'];

    return (
        <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Configuration</h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                <div className="input-group" style={{ marginBottom: 0 }}>
                    <label className="label">Tone</label>
                    <select
                        value={options.tone}
                        onChange={(e) => setOptions({ ...options, tone: e.target.value })}
                    >
                        {tones.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                </div>

                <div className="input-group" style={{ marginBottom: 0 }}>
                    <label className="label">Length</label>
                    <select
                        value={options.length}
                        onChange={(e) => setOptions({ ...options, length: e.target.value })}
                    >
                        {lengths.map(l => <option key={l} value={l.split(' ')[0]}>{l}</option>)}
                    </select>
                </div>

                <div className="input-group" style={{ marginBottom: 0 }}>
                    <label className="label">Language</label>
                    <select
                        value={options.language}
                        onChange={(e) => setOptions({ ...options, language: e.target.value })}
                    >
                        {languages.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default ControlPanel;
