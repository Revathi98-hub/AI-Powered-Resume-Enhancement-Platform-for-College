import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot } from 'lucide-react';

const processingMessages = [
    "Extracting resume...",
    "Enhancing content...",
    "Generating resume..."
];

function ProcessingComponent() {
    const [messageIdx, setMessageIdx] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIdx((prev) => (prev + 1) % processingMessages.length);
        }, 2200);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div 
            key="processing" 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex items-center justify-center min-h-[60vh] z-20 w-full"
        >
            <div className="flex flex-col items-center justify-center p-16 bg-white/80 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_rgb(0,0,0,0.06)] border border-white/60 relative overflow-hidden w-full max-w-lg mx-auto">
                <div className="relative mb-10">
                    <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 rounded-full animate-pulse"></div>
                    <div className="w-32 h-32 rounded-full border-4 border-indigo-50 border-t-indigo-600 animate-spin relative z-10"></div>
                    <div className="absolute inset-0 flex items-center justify-center z-20"><Bot className="w-10 h-10 text-indigo-600 animate-pulse" /></div>
                </div>
                <AnimatePresence mode="wait">
                    <motion.h3 
                        key={messageIdx} 
                        initial={{ opacity: 0, y: 10 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        exit={{ opacity: 0, y: -10 }} 
                        className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 mb-3 text-center"
                    >
                        {processingMessages[messageIdx]}
                    </motion.h3>
                </AnimatePresence>
                <p className="text-gray-400 font-medium">Please do not close this window.</p>
            </div>
        </motion.div>
    );
}

export default ProcessingComponent;
