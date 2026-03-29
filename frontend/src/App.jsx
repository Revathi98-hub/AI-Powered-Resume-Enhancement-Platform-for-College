import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Zap, Layout, Star, ShieldCheck, Sparkles, AlertCircle, UploadCloud, Edit3, DownloadCloud, Briefcase, Mail } from 'lucide-react';
import { uploadResume, enhanceResume, generateResume } from './api';
import UploadComponent from './UploadComponent';
import ProcessingComponent from './ProcessingComponent';
import EditorComponent from './EditorComponent';
import ResultComponent from './ResultComponent';

const features = [
    { icon: <Bot className="w-8 h-8 text-indigo-500"/>, title: "AI Content Enhancement", desc: "Our models professionally rewrite weak bullet points, correct grammar, and inject strong action verbs instantly without hallucinations." },
    { icon: <AlertCircle className="w-8 h-8 text-orange-500"/>, title: "ATS Keyword Analysis", desc: "Algorithms analyze your content explicitly against industry standards to instantly identify and list missing ATS keywords you need to add." },
    { icon: <Zap className="w-8 h-8 text-yellow-500"/>, title: "Real Resume Scoring", desc: "Evaluates your initial draft and generates an authentic ATS compatibility score out of 100 based on quantifiable metrics and strict structure." },
    { icon: <Layout className="w-8 h-8 text-blue-500"/>, title: "Multiple Stylings", desc: "Seamlessly switch between 'Classic Professional' or 'Modern Clean' layout rendering engines before exporting your final PDF." },
    { icon: <Briefcase className="w-8 h-8 text-cyan-500"/>, title: "Job Recommendations", desc: "The AI acts as a career coach, reading your specific technical proficiencies and explicitly recommending relevant industry job titles." },
    { icon: <Mail className="w-8 h-8 text-teal-500"/>, title: "Cover Letter Generator", desc: "Push a single button to generate and download a thoroughly tailored 3-paragraph entry-level cover letter based entirely on your resume data." },
    { icon: <Edit3 className="w-8 h-8 text-purple-500"/>, title: "In-Browser Editor", desc: "Retain complete control. Our built-in JSON editor dashboard lets you manually tweak the AI's output before rendering the document." },
    { icon: <ShieldCheck className="w-8 h-8 text-green-500"/>, title: "Locally Secure", desc: "Resumes are temporarily parsed in-memory and instantly destroyed. We never harvest your professional career data for ad-targeting." },
    { icon: <DownloadCloud className="w-8 h-8 text-pink-500"/>, title: "Dual Format Export", desc: "Download your newly polished resume directly as a high-quality PDF or an editable Microsoft Word DOCX document." }
];

const howItWorksSteps = [
    { step: 1, title: "Upload Your Existing Resume", desc: "Start by dropping your current PDF or DOCX file into our secure portal. Don't worry if it's messy or poorly formatted—our parsers will read everything.", icon: <UploadCloud className="w-10 h-10 text-indigo-500"/> },
    { step: 2, title: "AI Analysis & Rewriting", desc: "OpenAI structurally rewrites your bullet points, identifies missing ATS keywords, generates an initial ATS score, and suggests tailored job titles.", icon: <Bot className="w-10 h-10 text-purple-500"/> },
    { step: 3, title: "Review & Tweak", desc: "You're presented with an advanced, developer-style interface where you can review the AI's new structured JSON data and make final manual edits.", icon: <Edit3 className="w-10 h-10 text-teal-500"/> },
    { step: 4, title: "The Results Dashboard", desc: "Review your AI metrics, generate an instant cover letter, toggle between classic vs modern template styles, and download your final PDF/DOCX!", icon: <DownloadCloud className="w-10 h-10 text-green-500"/> }
];

function App() {
    const [page, setPage] = useState('home'); 
    const [step, setStep] = useState(1);
    const [globalError, setGlobalError] = useState('');
    const [improvedTextData, setImprovedTextData] = useState(null);
    const [scoreData, setScoreData] = useState({ original: 0, new: 0 });

    const processResume = async (file) => {
        try {
            setStep(2);
            
            const uploadRes = await uploadResume(file);
            const { structured_data } = uploadRes;
            
            const enhanceRes = await enhanceResume(structured_data);
            const { improved_text, original_score, new_score } = enhanceRes;
            
            setImprovedTextData(improved_text);
            setScoreData({ original: original_score, new: new_score });
            
            setTimeout(() => setStep(3), 1000);
        } catch (error) {
            setGlobalError(error.message || "An unexpected error occurred.");
            setStep(1);
        }
    };

    const handleSaveEditor = (finalJSON) => {
        setImprovedTextData(finalJSON);
        setStep(4);
    };    const handleGenerateFile = async (format, style) => {
        return await generateResume(improvedTextData, format, style);
    };

    return (
        <div className="min-h-screen font-sans bg-gradient-to-br from-white via-blue-50/50 to-purple-100/60 relative overflow-hidden hidden-scrollbar">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none fixed">
                <motion.div animate={{ x: [0, 80, 0], y: [0, 60, 0] }} transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }} className="absolute top-[-5%] left-[-10%] w-[50rem] h-[50rem] bg-indigo-200/40 rounded-full blur-3xl opacity-70" />
                <motion.div animate={{ x: [0, -60, 0], y: [0, 80, 0] }} transition={{ repeat: Infinity, duration: 18, ease: "easeInOut", delay: 2 }} className="absolute top-[10%] right-[-10%] w-[45rem] h-[45rem] bg-purple-200/50 rounded-full blur-3xl opacity-60" />
            </div>

            {/* Navigation Header */}
            <nav className="relative z-20 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setPage('home'); setStep(1); }}>
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl md:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-700 tracking-tight">Antigravity Resume AI</span>
                </div>
                <div className="hidden sm:flex items-center gap-8 text-sm font-bold text-gray-500">
                    <button onClick={() => setPage('howitworks')} className={`transition ${page === 'howitworks' ? 'text-indigo-600' : 'hover:text-indigo-600'}`}>How it Works</button>
                    <button onClick={() => setPage('features')} className={`transition ${page === 'features' ? 'text-indigo-600' : 'hover:text-indigo-600'}`}>Features</button>
                    <div className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-100 shadow-sm cursor-default">
                        <ShieldCheck className="w-4 h-4"/> 100% Private
                    </div>
                </div>
            </nav>

            <main className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-12 pb-24 min-h-[80vh]">
                <AnimatePresence mode="wait">
                    
                    {/* FEATURES PAGE */}
                    {page === 'features' && (
                        <motion.div key="features" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="pt-8">
                            <div className="text-center mb-20 relative">
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full -z-10" />
                                <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight mb-6">Platform <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Features</span></h1>
                                <p className="text-gray-500 text-xl font-medium max-w-2xl mx-auto">Discover the powerful toolkit built to help college students and fresh graduates automatically generate top-tier, recruiter-ready resumes.</p>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8" style={{ perspective: '1000px' }}>
                                {features.map((feat, idx) => (
                                    <motion.div key={idx} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} whileHover={{ y: -10, rotateX: 2, rotateY: -2, scale: 1.02 }} className="group bg-white/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_30px_60px_rgba(99,102,241,0.15)] transition-all duration-300 relative overflow-hidden" style={{ transformStyle: 'preserve-3d' }}>
                                        <div className="absolute -right-4 -top-4 w-32 h-32 bg-gradient-to-br from-white to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
                                        <div className="relative transform-gpu" style={{ transform: 'translateZ(30px)' }}>
                                            <div className="w-20 h-20 bg-gradient-to-b from-white to-gray-50 rounded-3xl flex items-center justify-center shadow-[inset_0_2px_10px_rgba(255,255,255,0.8),0_10px_20px_rgba(0,0,0,0.05)] border border-gray-100 mb-8 group-hover:shadow-[inset_0_2px_10px_rgba(255,255,255,0.8),0_15px_30px_rgba(99,102,241,0.2)] transition-shadow duration-300">
                                                {feat.icon}
                                            </div>
                                            <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-gray-900 to-gray-700 mb-4">{feat.title}</h3>
                                            <p className="text-gray-500 font-medium leading-relaxed">{feat.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                            <div className="mt-20 text-center">
                                <button onClick={() => { setPage('home'); setStep(1); }} className="px-10 py-5 bg-gradient-to-br from-gray-900 to-black text-white text-lg font-bold rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)] hover:-translate-y-1 transition-all">Experience the Magic Now</button>
                            </div>
                        </motion.div>
                    )}

                    {/* HOW IT WORKS PAGE */}
                    {page === 'howitworks' && (
                        <motion.div key="howitworks" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="pt-8">
                            <div className="text-center mb-20">
                                <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Works</span></h1>
                                <p className="text-gray-500 text-lg font-medium max-w-2xl mx-auto">Our highly complex architectural pipeline operates behind the scenes so that upgrading your career prospects is completely effortless.</p>
                            </div>
                            <div className="max-w-4xl mx-auto space-y-12">
                                {howItWorksSteps.map((item, idx) => (
                                    <motion.div key={idx} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="flex flex-col md:flex-row gap-8 items-center bg-white/60 backdrop-blur-xl p-8 rounded-3xl border border-white/50 shadow-lg">
                                        <div className="flex-shrink-0 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-inner border-4 border-indigo-50 relative">
                                            <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-black rounded-full flex items-center justify-center shadow-md">{item.step}</div>
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                                            <p className="text-gray-600 font-medium text-lg leading-relaxed">{item.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                            <div className="mt-16 text-center">
                                <button onClick={() => { setPage('home'); setStep(1); }} className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white md:text-lg font-bold rounded-xl shadow-[0_10px_20px_rgba(99,102,241,0.3)] hover:scale-105 transition-transform duration-300">Ready to start? Enhance your resume in seconds!</button>
                            </div>
                        </motion.div>
                    )}

                    {/* MAIN APPLICATION (HOME VIEW) */}
                    {page === 'home' && (
                        <motion.div key="home" className="w-full">
                            {globalError && (
                                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto bg-red-50/90 backdrop-blur border border-red-200 p-4 rounded-xl shadow-sm mb-8 flex items-start">
                                    <div className="flex-shrink-0 mt-0.5"><AlertCircle className="h-5 w-5 text-red-500" /></div>
                                    <div className="ml-3 text-sm text-red-700 font-bold">{globalError}</div>
                                </motion.div>
                            )}

                            {step === 1 && (
                                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[60vh] mb-24">
                                    <div className="max-w-xl relative z-20">
                                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 blur-backdrop border border-white backdrop-blur shadow-sm mb-6 text-sm font-bold text-indigo-800"><Star className="w-4 h-4 text-orange-400 fill-orange-400" /> Rated #1 by College Grads</div>
                                            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight mb-6 tracking-tight">Make your resume <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Unstoppable.</span></h1>
                                            <p className="text-xl text-gray-500 font-medium mb-10 leading-relaxed max-w-lg">Instantly reconstruct your layout, score your ATS impact, and let AI authentically rewrite your bullet points.</p>
                                        </motion.div>
                                        <UploadComponent onUploadSuccess={processResume} setGlobalError={setGlobalError} />
                                    </div>
                                    <motion.div className="hidden lg:flex justify-center relative w-full h-[600px] perspective-1000 z-10 pointer-events-none" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full blur-[80px] opacity-40 animate-pulse"></div>
                                        <motion.div animate={{ y: [-15, 15, -15], rotateY: [5, -5, 5], rotateX: [2, -2, 2] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }} className="relative w-80 h-[480px] bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 flex flex-col pt-12" style={{ transformStyle: 'preserve-3d' }}>
                                            <div className="w-full h-4 bg-gray-200 rounded-full mb-8 w-2/3 mx-auto"></div>
                                            <div className="w-full h-2 bg-indigo-100 rounded-full mb-3 w-3/4 mx-auto"></div>
                                            <div className="w-full h-2 bg-gray-100 rounded-full mb-10 w-1/2 mx-auto"></div>
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="mb-6"><div className="w-24 h-3 bg-gray-200 rounded-full mb-3"></div><div className="w-full h-2 bg-gray-100 rounded-full mb-2"></div><div className="w-full h-2 bg-gray-100 rounded-full mb-2"></div><div className="w-4/5 h-2 bg-gray-100 rounded-full"></div></div>
                                            ))}
                                            <motion.div animate={{ z: [20, 40, 20] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute -right-12 top-1/4 bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] border border-white flex items-center gap-3" style={{ transform: 'translateZ(50px)' }}>
                                                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg"><Bot className="w-6 h-6 text-white"/></div>
                                                <div><div className="text-xs font-bold text-gray-400 uppercase">Status</div><div className="text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">ATS Optimized</div></div>
                                            </motion.div>
                                        </motion.div>
                                    </motion.div>
                                </div>
                            )}

                            {step === 2 && <ProcessingComponent />}

                            {step === 3 && (
                                <motion.div key="editor" className="min-h-[60vh] flex flex-col z-20">
                                    <EditorComponent enhancedData={improvedTextData} onSave={handleSaveEditor} />
                                </motion.div>
                            )}

                            {step === 4 && (
                                <motion.div key="result" className="flex justify-center min-h-[60vh] items-center z-20 w-full mb-24">
                                    <div className="w-full max-w-4xl">
                                        <ResultComponent 
                                            originalScore={scoreData.original}
                                            newScore={scoreData.new}
                                            enhancedData={improvedTextData}
                                            generateFileCb={handleGenerateFile} 
                                            restart={() => { setStep(1); setImprovedTextData(null); setScoreData({original:0, new:0}); setGlobalError(''); }} 
                                            goToEdit={() => setStep(3)}
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
}

export default App;
