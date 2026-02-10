import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Calculator, ArrowRight, Zap, Sparkles, Percent, Loader, Gift } from 'lucide-react';
import FloatingHearts from '../components/FloatingHearts';

const CompatibilityMatch = () => {
    const navigate = useNavigate();
    const [name1, setName1] = useState('');
    const [name2, setName2] = useState('');
    const [calculating, setCalculating] = useState(false);
    const [score, setScore] = useState(0);
    const [message, setMessage] = useState('');
    const [progress, setProgress] = useState(0);
    const [analysisStep, setAnalysisStep] = useState('');
    const [showQuiz, setShowQuiz] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [currentAnswer, setCurrentAnswer] = useState('');
    const [showGift, setShowGift] = useState(false);
    const [giftOpened, setGiftOpened] = useState(false);

    const questions = [
        "What is your favorite memory of us? 💭",
        "What is the one thing you love most about me? ❤️",
        "Where would you want our dream date to be? 🌹",
        "What song reminds you of us? 🎵",
        "Will you be my Valentine forever? 💍"
    ];

    const handleNextQuestion = () => {
        if (!currentAnswer.trim()) return;

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setCurrentAnswer('');
        } else {
            setShowGift(true);
            setShowQuiz(false);
        }
    };

    const handleOpenGift = () => {
        setGiftOpened(true);

    };

    const handleCalculatedContinue = () => {
        setShowQuiz(true);
    };

    const analysisSteps = [
        "Analyzing names...",
        "Measuring heartbeats...",
        "Checking star alignment...",
        "Calculating soulmate factor...",
        "Finalizing destiny..."
    ];

    const handleCalculate = () => {
        if (!name1 || !name2) return;

        setCalculating(true);
        setScore(0);
        setProgress(0);

        // Analysis steps animation
        let stepIndex = 0;
        const stepInterval = setInterval(() => {
            setAnalysisStep(analysisSteps[stepIndex]);
            stepIndex++;
            if (stepIndex >= analysisSteps.length) stepIndex = 0;
        }, 600);

        // Progress bar simulation
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    return 100;
                }
                return prev + 1.5;
            });
        }, 30);

        // Random score fluctuation before 100
        const scoreInterval = setInterval(() => {
            setScore(Math.floor(Math.random() * 99));
        }, 50);

        // Finish calculation
        setTimeout(() => {
            clearInterval(stepInterval);
            clearInterval(progressInterval);
            clearInterval(scoreInterval);
            setScore(100);
            setProgress(100);
            setCalculating(false);
            setMessage("PERFECT MATCH!");


        }, 3500);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-100 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">

            {/* Background Animations */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <FloatingHearts />
            </div>

            <AnimatePresence mode='wait'>
                {!showQuiz && !showGift ? (
                    <motion.div
                        key="calculator"
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -50, opacity: 0 }}
                        className="w-full flex flex-col items-center"
                    >
                        <motion.div
                            initial={{ y: -50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="z-10 text-center mb-6 md:mb-8"
                        >
                            <div className="inline-block p-3 bg-white/50 backdrop-blur-sm rounded-full mb-4 shadow-sm">
                                <Calculator className="w-6 h-6 md:w-8 md:h-8 text-rose-500" />
                            </div>
                            <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 drop-shadow-sm">
                                Love Calculator
                            </h1>
                            <p className="text-gray-500 text-sm md:text-base font-medium tracking-wide mt-2">scientifically proven (maybe)</p>
                        </motion.div>

                        <motion.div
                            className="w-full max-w-lg bg-white/80 backdrop-blur-xl p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/50 relative z-10"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            whileHover={{ y: -5 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            {!calculating && score !== 100 ? (
                                <div className="space-y-6 md:space-y-8">
                                    <div className="space-y-6">
                                        <div className="relative group">
                                            <label className="block text-xs md:text-sm font-bold text-rose-400 mb-2 ml-1">YOUR NAME</label>
                                            <input
                                                type="text"
                                                value={name1}
                                                onChange={(e) => setName1(e.target.value)}
                                                className="w-full px-4 py-3 md:px-6 md:py-4 bg-rose-50/50 border-2 border-rose-100 rounded-xl md:rounded-2xl focus:border-rose-400 focus:bg-white outline-none transition-all text-gray-700 font-bold text-base md:text-lg placeholder-rose-200"
                                                placeholder="Name 1"
                                            />
                                            <Heart className="absolute right-4 top-[38px] md:top-[42px] text-rose-300 w-4 h-4 md:w-5 md:h-5 group-focus-within:text-rose-500 transition-colors" />
                                        </div>

                                        <div className="flex justify-center -my-4 relative z-20">
                                            <div className="bg-white p-2 md:p-3 rounded-full shadow-lg border-4 border-rose-50">
                                                <Sparkles className="text-yellow-400 w-6 h-6 md:w-8 md:h-8 animate-spin-slow" />
                                            </div>
                                        </div>

                                        <div className="relative group">
                                            <label className="block text-xs md:text-sm font-bold text-purple-400 mb-2 ml-1">PARTNER'S NAME</label>
                                            <input
                                                type="text"
                                                value={name2}
                                                onChange={(e) => setName2(e.target.value)}
                                                className="w-full px-4 py-3 md:px-6 md:py-4 bg-purple-50/50 border-2 border-purple-100 rounded-xl md:rounded-2xl focus:border-purple-400 focus:bg-white outline-none transition-all text-gray-700 font-bold text-base md:text-lg placeholder-purple-200"
                                                placeholder="Name 2"
                                            />
                                            <Heart className="absolute right-4 top-[38px] md:top-[42px] text-purple-300 w-4 h-4 md:w-5 md:h-5 group-focus-within:text-purple-500 transition-colors" />
                                        </div>
                                    </div>

                                    <button
                                        onClick={handleCalculate}
                                        disabled={!name1 || !name2}
                                        className="w-full py-4 md:py-5 bg-gradient-to-r from-rose-500 to-purple-600 text-white rounded-xl md:rounded-2xl font-black text-lg md:text-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed group relative overflow-hidden"
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            CALCULATE <Zap className="w-5 h-5 fill-white group-hover:animate-ping" />
                                        </span>
                                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                    </button>
                                </div>
                            ) : calculating ? (
                                <div className="py-8 md:py-12 flex flex-col items-center justify-center text-center space-y-8">
                                    {/* Custom Circular Progress */}
                                    <div className="relative w-40 h-40 md:w-48 md:h-48">
                                        <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 100 100">
                                            <circle cx="50" cy="50" r="45" fill="none" stroke="#fce7f3" strokeWidth="8" />
                                            <motion.circle
                                                cx="50" cy="50" r="45" fill="none" stroke="#db2777" strokeWidth="8"
                                                strokeLinecap="round"
                                                strokeDasharray="283"
                                                strokeDashoffset={283 - (283 * progress) / 100}
                                                transition={{ duration: 0.1 }}
                                            />
                                        </svg>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                                            <span className="text-4xl md:text-5xl font-black text-rose-600">{score}%</span>
                                            <Heart className="w-5 h-5 md:w-6 md:h-6 text-rose-400 animate-beat mt-2 fill-rose-400" />
                                        </div>
                                    </div>

                                    <div className="space-y-2 w-full">
                                        <h3 className="text-lg md:text-xl font-bold text-gray-700 animate-pulse">{analysisStep}</h3>
                                        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-gradient-to-r from-rose-500 to-purple-500"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-center py-4 md:py-6"
                                >
                                    <motion.div
                                        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                                        transition={{ repeat: Infinity, duration: 2 }}
                                        className="inline-block mb-4 md:mb-6"
                                    >
                                        <div className="relative">
                                            <Heart className="w-24 h-24 md:w-32 md:h-32 text-red-500 fill-red-500 drop-shadow-2xl" />
                                            <span className="absolute inset-0 flex items-center justify-center text-white font-black text-2xl md:text-3xl">100%</span>
                                        </div>
                                    </motion.div>

                                    <h2 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600 mb-2 uppercase italic tracking-tighter">
                                        {message}
                                    </h2>
                                    <p className="text-gray-500 text-sm md:text-base font-medium mb-6 md:mb-8">Even the algorithm agrees!</p>

                                    <button
                                        onClick={handleCalculatedContinue}
                                        className="w-full py-4 md:py-5 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-xl md:rounded-2xl font-bold text-lg md:text-xl shadow-lg hover:shadow-pink-200/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 cursor-pointer group"
                                    >
                                        <span>Click for a Surprise!</span>
                                        <Sparkles className="w-5 h-5 md:w-6 md:h-6 group-hover:spin transition-transform" />
                                    </button>
                                </motion.div>
                            )}
                        </motion.div>
                    </motion.div>
                ) : showQuiz ? (
                    <motion.div
                        key="quiz"
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -50, opacity: 0 }}
                        className="w-full max-w-lg bg-white/90 backdrop-blur-xl p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-rose-100 z-10"
                    >
                        <div className="text-center space-y-4 md:space-y-6">
                            <span className="inline-block px-3 py-1 md:px-4 md:py-1 bg-rose-100 text-rose-500 rounded-full text-xs md:text-sm font-bold tracking-wider">
                                QUESTION {currentQuestionIndex + 1}/{questions.length}
                            </span>

                            <h2 className="text-xl md:text-3xl font-extrabold text-gray-800 leading-tight">
                                {questions[currentQuestionIndex]}
                            </h2>

                            <input
                                autoFocus
                                type="text"
                                value={currentAnswer}
                                onChange={(e) => setCurrentAnswer(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleNextQuestion()}
                                className="w-full px-4 py-3 md:px-6 md:py-4 bg-white border-2 border-rose-100 rounded-xl md:rounded-2xl focus:border-rose-400 focus:ring-4 focus:ring-rose-100 outline-none transition-all text-gray-700 font-medium text-base md:text-lg text-center placeholder-gray-300 shadow-inner"
                                placeholder="Type your answer here..."
                            />

                            <button
                                onClick={handleNextQuestion}
                                disabled={!currentAnswer.trim()}
                                className="w-full py-3 md:py-4 bg-gradient-to-r from-rose-500 to-purple-600 text-white rounded-xl md:rounded-2xl font-bold text-base md:text-lg shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed group"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    Next Question <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="gift"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex flex-col items-center justify-center z-10 w-full px-4"
                    >
                        {!giftOpened ? (
                            <div className="text-center space-y-6 md:space-y-8 cursor-pointer group" onClick={handleOpenGift}>
                                <motion.div
                                    animate={{
                                        y: [0, -20, 0],
                                        rotate: [0, -5, 5, 0]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className="relative inline-block"
                                >
                                    <Gift className="w-32 h-32 md:w-48 md:h-48 text-rose-500 fill-rose-100 stroke-1" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Sparkles className="w-16 h-16 md:w-24 md:h-24 text-yellow-400 animate-pulse mix-blend-screen" />
                                    </div>
                                </motion.div>
                                <h2 className="text-3xl md:text-4xl font-black text-white drop-shadow-lg animate-bounce">
                                    Tap to Open!
                                </h2>
                            </div>
                        ) : (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="bg-white/95 backdrop-blur-xl p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] shadow-2xl w-full max-w-md text-center border-4 border-rose-200"
                            >
                                <div className="mb-4 md:mb-6">
                                    <Heart className="w-16 h-16 md:w-20 md:h-20 text-rose-500 fill-rose-500 mx-auto animate-beat" />
                                </div>
                                <h2 className="text-2xl md:text-3xl font-black text-rose-600 mb-2 md:mb-4">Happy Valentine's Day!</h2>
                                <p className="text-gray-600 text-base md:text-lg mb-6 md:mb-8 leading-relaxed font-medium">
                                    You are the best gift I could ever ask for. Thank you for being you! ❤️
                                </p>
                                <button
                                    onClick={() => navigate('/scroll-to-meet')}
                                    className="w-full py-3 md:py-4 bg-gradient-to-r from-rose-500 to-purple-600 text-white rounded-full font-bold text-base md:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
                                >
                                    Continue Our Journey
                                </button>
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CompatibilityMatch;
