import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, AlertCircle } from 'lucide-react';

function EditorComponent({ enhancedData, onSave }) {
    const [jsonString, setJsonString] = useState(JSON.stringify(enhancedData, null, 4));
    const [error, setError] = useState('');

    const handleSave = () => {
        try {
            const parsed = JSON.parse(jsonString);
            setError('');
            onSave(parsed);
        } catch (e) {
            setError("Invalid JSON format. Please check your syntax (missing commas, quotes, etc).");
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col w-full max-w-4xl mx-auto p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] border border-white/60"
        >
            <div className="mb-6 flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Review & Edit Content</h2>
                    <p className="text-gray-500 font-medium">Make final adjustments to the AI's content before PDF generation.</p>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex gap-3 items-center text-sm font-bold">
                    <AlertCircle className="w-5 h-5"/>
                    <span>{error}</span>
                </div>
            )}

            <div className="w-full bg-slate-900 rounded-2xl p-4 shadow-inner mb-6 relative group overflow-hidden">
                <div className="absolute top-2 right-4 text-xs font-bold text-slate-500 uppercase tracking-widest">JSON Data Model</div>
                <textarea
                    value={jsonString}
                    onChange={(e) => setJsonString(e.target.value)}
                    className="w-full h-[500px] bg-transparent text-emerald-400 font-mono text-sm leading-relaxed outline-none resize-none hidden-scrollbar mt-4"
                    spellCheck="false"
                />
            </div>

            <div className="flex justify-end">
                <motion.button 
                    whileHover={{ scale: 1.02, boxShadow: "0px 10px 20px rgba(99, 102, 241, 0.2)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    className="py-4 px-8 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-3"
                >
                    <Save strokeWidth={2.5} className="w-5 h-5" />
                    <span>Save & Finalize Resume</span>
                </motion.button>
            </div>
        </motion.div>
    );
}

export default EditorComponent;
