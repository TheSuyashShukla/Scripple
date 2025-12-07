import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SavedScripts = () => {
    const [scripts, setScripts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedScript, setSelectedScript] = useState(null);

    useEffect(() => {
        fetchScripts();
    }, []);

    const fetchScripts = async () => {
        try {
            const res = await axios.get('/scripts', {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            setScripts(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, e) => {
        e.stopPropagation();
        if (!window.confirm('Are you sure you want to delete this script?')) return;

        try {
            await axios.delete(`/scripts/${id}`, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            setScripts(scripts.filter(s => s._id !== id));
            if (selectedScript?._id === id) setSelectedScript(null);
        } catch (err) {
            console.error(err);
            alert('Failed to delete script');
        }
    };

    return (
        <div style={{ padding: '2rem 0' }}>
            <h2 style={{ marginBottom: '2rem' }}>My Library</h2>

            {loading ? (
                <div>Loading...</div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem', height: 'calc(100vh - 200px)' }}>
                    {/* Sidebar List */}
                    <div className="glass-card" style={{ padding: '1rem', overflowY: 'auto' }}>
                        {scripts.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No scripts yet.</p>
                        ) : (
                            scripts.map(script => (
                                <div
                                    key={script._id}
                                    onClick={() => setSelectedScript(script)}
                                    style={{
                                        padding: '1rem',
                                        marginBottom: '0.5rem',
                                        borderRadius: '8px',
                                        background: selectedScript?._id === script._id ? 'hsla(var(--primary), 0.2)' : 'transparent',
                                        cursor: 'pointer',
                                        border: '1px solid transparent',
                                        borderColor: selectedScript?._id === script._id ? 'hsl(var(--primary))' : 'transparent'
                                    }}
                                >
                                    <h4 style={{ fontSize: '1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {script.title}
                                    </h4>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        <span>{new Date(script.createdAt).toLocaleDateString()}</span>
                                        <button
                                            onClick={(e) => handleDelete(script._id, e)}
                                            style={{ background: 'none', border: 'none', color: '#ff6b6b', cursor: 'pointer' }}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Preview Area */}
                    <div className="glass-card" style={{ padding: '2rem', overflowY: 'auto' }}>
                        {selectedScript ? (
                            <div>
                                <div style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                    <h3>{selectedScript.title}</h3>
                                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        <span style={{ background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{selectedScript.options?.template}</span>
                                        <span style={{ background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{selectedScript.options?.tone}</span>
                                        <span style={{ background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{selectedScript.options?.length}</span>
                                    </div>
                                </div>
                                <div style={{ whiteSpace: 'pre-wrap', fontFamily: 'Courier Prime, monospace', lineHeight: '1.6' }}>
                                    {selectedScript.content}
                                </div>
                            </div>
                        ) : (
                            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                                Select a script to view details
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SavedScripts;
