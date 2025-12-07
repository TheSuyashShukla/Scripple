import React, { useState } from 'react';
import TemplatePicker from '../components/TemplatePicker';
import ControlPanel from '../components/ControlPanel';
import ScriptOutput from '../components/ScriptOutput';
import axios from 'axios';

const Generator = () => {
    const [description, setDescription] = useState('');
    const [template, setTemplate] = useState('YouTube');
    const [options, setOptions] = useState({
        tone: 'Professional',
        length: 'Medium',
        language: 'English'
    });
    const [script, setScript] = useState('');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    const handleGenerate = async () => {
        if (!description) return alert('Please enter a description');

        setLoading(true);
        setScript('');

        try {
            const payload = {
                description,
                template,
                ...options
            };
            const res = await axios.post('/generate', payload, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            setScript(res.data.script);
        } catch (err) {
            console.error(err);
            alert('Failed to generate script: ' + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    const handleRevision = async (action) => {
        if (!script) return;
        setLoading(true);

        let revisionNote = "";
        if (action === 'improve') revisionNote = "Refine the content, make it more engaging and polish the dialogue/narration.";
        if (action === 'shorten') revisionNote = "Make the script shorter and more concise without losing key points.";
        if (action === 'expand') revisionNote = "Expand on the ideas, add more detail and lengthen the script.";

        const newDescription = `Original Request: ${description}. \n\nCurrent Script:\n${script}\n\nTask: ${revisionNote}`;

        try {
            const payload = {
                description: newDescription,
                template,
                ...options,
                tone: options.tone,
                length: options.length,
                language: options.language
            };
            const res = await axios.post('/generate', payload, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            setScript(res.data.script);
        } catch (err) {
            console.error(err);
            alert('Failed to revise script');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!script) return;
        setSaving(true);
        try {
            await axios.post('/scripts', {
                title: `${template} - ${description.substring(0, 30)}...`,
                description,
                content: script,
                options: { ...options, template }
            }, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            alert('Script saved to dashboard!');
        } catch (err) {
            console.error(err);
            alert('Failed to save script');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div style={{ padding: '2rem 0' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>AI Script Studio</h2>

            <TemplatePicker selectedTemplate={template} setSelectedTemplate={setTemplate} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem', alignItems: 'start' }}>
                <div className="glass-card">
                    <label className="label">Script Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Describe your video idea, plot, or product..."
                        style={{ height: '150px', resize: 'vertical', marginBottom: '1.5rem' }}
                    />
                    <button
                        onClick={handleGenerate}
                        className="btn btn-primary"
                        style={{ width: '100%', fontSize: '1.1rem' }}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <div className="spinner" style={{ marginRight: '0.5rem', border: '3px solid rgba(255,255,255,0.3)', borderTopColor: 'white', width: '20px', height: '20px' }}></div>
                                Generating Magic...
                            </>
                        ) : 'Generate Script ✨'}
                    </button>
                </div>

                <div>
                    <ControlPanel options={options} setOptions={setOptions} />
                </div>
            </div>

            <ScriptOutput script={script} onSave={handleSave} isSaving={saving} onRevision={handleRevision} isGenerating={loading} />
        </div>
    );
};

export default Generator;
