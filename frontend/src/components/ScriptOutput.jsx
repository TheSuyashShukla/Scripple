import ReactMarkdown from 'react-markdown';

const ScriptOutput = ({ script, onSave, isSaving, onRevision, isGenerating }) => {
    const downloadPDF = () => {
        const doc = new jsPDF();
        // Remove markdown symbols for PDF
        const cleanScript = script.replace(/\*\*/g, '').replace(/###/g, '').replace(/\*/g, '').replace(/#/g, '');
        const splitText = doc.splitTextToSize(cleanScript, 180);
        doc.text(splitText, 15, 15);
        doc.save('script.pdf');
    };

    const downloadTXT = () => {
        const element = document.createElement("a");
        const file = new Blob([script], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "script.txt";
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    if (!script) return null;

    return (
        <div className="glass-card" style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>Generated Script</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={downloadPDF} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>PDF</button>
                    <button onClick={downloadTXT} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>TXT</button>
                    <button onClick={onSave} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }} disabled={isSaving}>
                        {isSaving ? 'Saving...' : 'Save Script'}
                    </button>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                <button onClick={() => onRevision('improve')} disabled={isGenerating} className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>✨ Improve</button>
                <button onClick={() => onRevision('shorten')} disabled={isGenerating} className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>✂️ Shorten</button>
                <button onClick={() => onRevision('expand')} disabled={isGenerating} className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>➕ Expand</button>
            </div>

            <div style={{
                background: 'rgba(0,0,0,0.3)',
                padding: '2rem',
                borderRadius: '8px',
                fontFamily: 'Courier Prime, monospace',
                lineHeight: '1.6',
                maxHeight: '600px',
                overflowY: 'auto',
                border: '1px solid rgba(255,255,255,0.1)'
            }}>
                <ReactMarkdown>{script}</ReactMarkdown>
            </div>
        </div>
    );
};

export default ScriptOutput;
