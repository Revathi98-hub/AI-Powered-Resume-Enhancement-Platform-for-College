import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, FileUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function UploadComponent({ onUploadSuccess, setGlobalError }) {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [isDragOver, setIsDragOver] = useState(false);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            setFile(e.dataTransfer.files[0]);
        }
    }

    const handleUpload = async () => {
        if (!file) return;
        setUploading(true);
        setGlobalError('');
        try {
            await onUploadSuccess(file);
        } catch (error) {
            setGlobalError(error.message);
            setUploading(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="flex flex-col w-full p-8 bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/40 relative overflow-hidden"
        >
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-400/20 blur-3xl rounded-full pointer-events-none"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-400/20 blur-3xl rounded-full pointer-events-none"></div>

            <h3 className="text-2xl font-bold mb-2 text-gray-900 tracking-tight">Level Up Your Resume</h3>
            <p className="text-gray-500 mb-6 font-medium text-sm">Upload your current PDF or DOCX file to begin the AI enhancement process.</p>
            
            <div className="w-full flex justify-center mb-6 relative group">
                <motion.label 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={handleDrop}
                    className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden shadow-inner ${
                        isDragOver ? 'border-purple-500 bg-purple-50/50' : 'border-indigo-200 bg-white/40 hover:bg-white/80 hover:border-indigo-400 hover:shadow-[0_0_25px_rgba(99,102,241,0.2)]'
                    }`}
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    
                    <div className="flex flex-col items-center justify-center pt-5 pb-6 pointer-events-none z-10">
                        <motion.div 
                            animate={isDragOver ? { y: -5, scale: 1.1 } : { y: 0, scale: 1 }} 
                            transition={{ type: "spring", stiffness: 300, damping: 10 }}
                            className="bg-indigo-100/50 p-4 rounded-full mb-4 group-hover:bg-indigo-100 transition-colors"
                        >
                            <FileUp className={`w-10 h-10 ${isDragOver ? 'text-purple-600' : 'text-indigo-500'}`} strokeWidth={2}/>
                        </motion.div>
                        <p className="mb-2 text-sm text-gray-700 font-medium">
                            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Click to browse</span> or drag & drop
                        </p>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">PDF or DOCX (MAX. 5MB)</p>
                    </div>
                    <input type="file" className="hidden" accept=".pdf,.docx" onChange={handleFileChange} />
                </motion.label>
            </div>

            <AnimatePresence>
                {file && (
                    <motion.div 
                        initial={{ opacity: 0, x: -20, height: 0 }}
                        animate={{ opacity: 1, x: 0, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="w-full flex items-center justify-between bg-white/90 px-4 py-3 rounded-xl border border-indigo-50 shadow-sm mb-6"
                    >
                        <div className="flex items-center space-x-3 overflow-hidden">
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" strokeWidth={2.5}/>
                            <span className="text-sm font-bold text-gray-700 truncate">{file.name}</span>
                        </div>
                        <button 
                            onClick={() => setFile(null)} 
                            className="text-xs text-red-400 hover:text-red-600 font-bold transition"
                        >
                            Remove
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button 
                whileHover={!uploading && file ? { scale: 1.03, boxShadow: "0px 15px 30px rgba(99, 102, 241, 0.4)" } : {}}
                whileTap={!uploading && file ? { scale: 0.97 } : {}}
                onClick={handleUpload} 
                disabled={!file || uploading}
                className={`w-full py-4 px-6 font-bold text-white rounded-xl shadow-lg transition-all duration-300 relative overflow-hidden group ${
                    (!file || uploading) 
                        ? 'bg-gray-300 cursor-not-allowed shadow-none border border-gray-200' 
                        : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 border border-white/10'
                }`}
            >
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                {uploading ? (
                    <div className="flex items-center justify-center space-x-2 relative z-10">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Initializing...</span>
                    </div>
                ) : (
                    <span className="relative z-10 text-lg flex items-center justify-center gap-2">
                        Enhance Resume Now
                    </span>
                )}
            </motion.button>
        </motion.div>
    );
}

export default UploadComponent;
