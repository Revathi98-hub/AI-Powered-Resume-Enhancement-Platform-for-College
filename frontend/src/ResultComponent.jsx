import React, { useState, useEffect } from 'react';
import { DownloadCloud, FileText, RefreshCcw, CheckCircle, TrendingUp, Sparkles, Edit3, Briefcase, Mail, Check, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateCoverLetter } from './api';

function ResultComponent({ restart, generateFileCb, originalScore, newScore, goToEdit, enhancedData }) {
    const [downloadingPdf, setDownloadingPdf] = useState(false);
    const [downloadingDocx, setDownloadingDocx] = useState(false);
    const [generatingCoverLetter, setGeneratingCoverLetter] = useState(false);
    const [clSuccess, setClSuccess] = useState('');
    const [clError, setClError] = useState('');
    
    const [displayScore, setDisplayScore] = useState(originalScore);
    const [templateStyle, setTemplateStyle] = useState('classic'); // 'classic' or 'modern'

    useEffect(() => {
        let current = originalScore;
        const interval = setInterval(() => {
            if (current < newScore) {
                current += 1;
                setDisplayScore(current);
            } else {
                clearInterval(interval);
            }
        }, 40);
        return () => clearInterval(interval);
    }, [newScore, originalScore]);

    const handleDownload = async (format) => {
        if (format === 'pdf') setDownloadingPdf(true);
        else setDownloadingDocx(true);
        
        try {
            const blob = await generateFileCb(format, templateStyle);
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Enhanced_Resume_${templateStyle}.${format}`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (e) {
            console.error("Download failed", e);
            alert("Failed to download file.");
        } finally {
            if (format === 'pdf') setDownloadingPdf(false);
            else setDownloadingDocx(false);
        }
    };

    const handleGenerateCoverLetter = async () => {
        setGeneratingCoverLetter(true);
        setClError('');
        setClSuccess('');
        try {
            const res = await generateCoverLetter(enhancedData);
            
            // Build a text file and trigger download
            const blob = new Blob([res.cover_letter], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Cover_Letter.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            setClSuccess('Cover letter generated and downloaded!');
        } catch (e) {
            setClError('Failed to generate cover letter.');
        } finally {
            setGeneratingCoverLetter(false);
        }
    };

    const jobRecs = enhancedData?.["Job Recommendations"] || [];
    const missingKeywords = enhancedData?.["Missing ATS Keywords"] || [];

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="flex flex-col lg:flex-row gap-8 items-start w-full bg-white/80 backdrop-blur-2xl rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] border border-white/60 p-6 md:p-8 relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-96 h-96 bg-green-400/10 blur-3xl rounded-full pointer-events-none"></div>

            {/* Left Column: Actions */}
            <div className="flex-1 w-full flex flex-col items-center">
                <motion.div 
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                    className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-green-500/30"
                >
                    <CheckCircle className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5}/>
                </motion.div>
                
                <h2 className="text-3xl md:text-4xl font-extrabold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 text-center tracking-tight">
                    Enhancement Complete!
                </h2>
                <p className="text-sm md:text-base text-gray-500 mb-8 text-center font-medium max-w-sm">
                    Your resume has been completely rebuilt with ATS-friendly layout mapping and action verbs.
                </p>

                {/* Template Selection */}
                <div className="w-full mb-8">
                    <label className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-widest mb-3 block text-center">Select Template Style</label>
                    <div className="flex flex-col sm:flex-row bg-gray-100 p-1.5 rounded-2xl gap-1">
                        <button 
                            onClick={() => setTemplateStyle('classic')}
                            className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-xl transition-all ${templateStyle === 'classic' ? 'bg-white text-indigo-700 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Classic Professional
                        </button>
                        <button 
                            onClick={() => setTemplateStyle('modern')}
                            className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-xl transition-all ${templateStyle === 'modern' ? 'bg-white text-indigo-700 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Modern Clean
                        </button>
                    </div>
                </div>

                <div className="w-full space-y-4 mb-8">
                    <motion.button 
                        whileHover={{ scale: 1.03, boxShadow: "0px 10px 20px rgba(0,0,0,0.15)" }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleDownload('pdf')}
                        disabled={downloadingPdf}
                        className="w-full py-4 px-6 bg-gradient-to-r from-gray-900 to-gray-800 hover:from-black hover:to-gray-900 text-white font-bold rounded-xl shadow-xl transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
                    >
                        {downloadingPdf ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <DownloadCloud strokeWidth={2.5} className="w-5 h-5" />
                        )}
                        <span>Download Resume PDF</span>
                    </motion.button>
                    
                    <motion.button 
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleDownload('docx')}
                        disabled={downloadingDocx}
                        className="w-full py-4 px-6 bg-white hover:bg-indigo-50 text-indigo-700 font-bold rounded-xl shadow-sm border-2 border-indigo-100 transition-all flex items-center justify-center gap-3"
                    >
                        {downloadingDocx ? (
                            <div className="w-5 h-5 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
                        ) : (
                            <FileText strokeWidth={2.5} className="w-5 h-5" />
                        )}
                        <span>Download Editable DOCX</span>
                    </motion.button>
                </div>
            </div>

            {/* Right Column: AI Analytics Dashboard */}
            <div className="flex-1 w-full flex flex-col gap-6">
                
                {/* Resume Score Metrics */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="w-full bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100/50 rounded-2xl p-6 relative overflow-hidden shadow-inner flex flex-col"
                >
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1"><Sparkles className="w-4 h-4 text-purple-500" /> Real AI Score</span>
                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +{newScore - originalScore} PTS</span>
                    </div>
                    <div className="flex items-baseline gap-3 mb-1">
                        <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-purple-600 to-indigo-600">{displayScore}</span>
                        <span className="text-gray-400 font-bold text-xl">/ 100</span>
                    </div>
                    <span className="text-xs text-gray-500 font-medium">From {originalScore} raw unenhanced score</span>
                </motion.div>

                {/* Job Recommendations */}
                {jobRecs.length > 0 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2"><Briefcase className="w-4 h-4 text-blue-500"/> Recommended Roles</h4>
                        <div className="flex flex-wrap gap-2">
                            {jobRecs.map((job, i) => (
                                <span key={i} className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg border border-blue-100">{job}</span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Missing Keywords */}
                {missingKeywords.length > 0 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2"><AlertCircle className="w-4 h-4 text-orange-500"/> Missing ATS Keywords</h4>
                        <div className="flex flex-wrap gap-2">
                            {missingKeywords.map((kw, i) => (
                                <span key={i} className="px-3 py-1 bg-orange-50/50 text-orange-600 text-xs font-bold rounded-lg border border-orange-100/50 flex items-center gap-1"><Check className="w-3 h-3"/> {kw}</span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Cover Letter Gen */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-5 border border-teal-100 shadow-sm">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2"><Mail className="w-4 h-4 text-teal-600"/> Cover Letter</h4>
                    <button 
                        onClick={handleGenerateCoverLetter} 
                        disabled={generatingCoverLetter}
                        className="w-full py-3 bg-white hover:bg-teal-600 hover:text-white border border-teal-200 text-teal-700 font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-sm shadow-sm"
                    >
                        {generatingCoverLetter ? <div className="w-4 h-4 border-2 border-teal-200 border-t-teal-700 rounded-full animate-spin" /> : <Sparkles className="w-4 h-4" />}
                        Generate Tailored Cover Letter
                    </button>
                    {clSuccess && <p className="text-xs text-green-600 mt-2 font-bold text-center">{clSuccess}</p>}
                    {clError && <p className="text-xs text-red-600 mt-2 font-bold text-center">{clError}</p>}
                </motion.div>

                {/* Bottom Actions */}
                <div className="flex items-center gap-4 justify-between pt-2 border-t border-gray-100 w-full mt-2">
                    <button onClick={goToEdit} className="group flex items-center gap-1.5 text-xs text-gray-400 hover:text-purple-600 font-bold transition-colors">
                        <Edit3 className="w-3.5 h-3.5" /> Modify Details
                    </button>
                    <button onClick={restart} className="group flex items-center gap-1.5 text-xs text-gray-400 hover:text-indigo-600 font-bold transition-colors">
                        <RefreshCcw className="w-3.5 h-3.5 group-hover:-rotate-90 transition-transform duration-500" /> Enhance Another
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

export default ResultComponent;
