import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Pause, SkipForward, Music } from 'lucide-react';

const PlaylistIntro = () => {
    const navigate = useNavigate();
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);
    const [currentLyric, setCurrentLyric] = useState("");

    // Simulated lyrics with timestamps (seconds)
    const lyrics = [
        { time: 0, text: "For the one who makes my heart beat..." },
        { time: 5, text: "Every moment with you is a melody," },
        { time: 10, text: "Playing on repeat in my mind." },
        { time: 15, text: "I've loved you for a thousand years..." },
        { time: 20, text: "And I'll love you for a thousand more." },
    ];

    useEffect(() => {
        if (!audioRef.current) return;

        const handleTimeUpdate = () => {
            const currentTime = audioRef.current.currentTime;
            const lyric = lyrics.reduce((prev, curr) => {
                return (currentTime >= curr.time) ? curr.text : prev;
            }, "");
            setCurrentLyric(lyric);
        };

        audioRef.current.addEventListener('timeupdate', handleTimeUpdate);
        return () => {
            if (audioRef.current) audioRef.current.removeEventListener('timeupdate', handleTimeUpdate);
        };
    }, []);

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleNext = () => {
        navigate('/landing');
    };

    return (
        <div className="min-h-screen bg-neutral-900 flex flex-col items-center justify-center p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>

            {/* Cassette Tape Visual */}
            <motion.div
                className="relative w-80 h-52 bg-orange-400 rounded-xl shadow-2xl border-4 border-gray-800 flex flex-col items-center justify-center p-4"
                animate={isPlaying ? { rotate: [0, 1, 0, -1, 0] } : {}}
                transition={{ repeat: Infinity, duration: 0.5 }}
            >
                <div className="w-full bg-black h-12 rounded-t-lg mb-2 flex items-center justify-between px-4">
                    <span className="text-white font-mono text-xs">SIDE A</span>
                    <span className="text-white font-mono text-xs">90 MIN</span>
                </div>

                {/* Tape Reels */}
                <div className="w-full bg-white h-24 rounded-lg flex items-center justify-center gap-8 relative overflow-hidden border-2 border-gray-300">
                    <motion.div
                        className="w-16 h-16 rounded-full border-4 border-gray-800 flex items-center justify-center bg-transparent z-10"
                        animate={isPlaying ? { rotate: 360 } : {}}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    >
                        <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                        <div className="absolute w-12 h-1 bg-gray-800"></div>
                        <div className="absolute h-12 w-1 bg-gray-800"></div>
                    </motion.div>

                    <motion.div
                        className="w-16 h-16 rounded-full border-4 border-gray-800 flex items-center justify-center bg-transparent z-10"
                        animate={isPlaying ? { rotate: 360 } : {}}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    >
                        <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                        <div className="absolute w-12 h-1 bg-gray-800"></div>
                        <div className="absolute h-12 w-1 bg-gray-800"></div>
                    </motion.div>

                    {/* Tape Window */}
                    <div className="absolute inset-0 bg-gray-100 opacity-50 z-0"></div>
                </div>

                <div className="mt-2 w-full bg-gray-800 text-white font-handwriting text-center py-1 rounded">
                    My Playlist for You
                </div>
            </motion.div>

            {/* Controls */}
            <div className="mt-12 flex gap-8">
                <button
                    onClick={togglePlay}
                    className="w-16 h-16 rounded-full bg-white text-neutral-900 flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                >
                    {isPlaying ? <Pause fill="black" /> : <Play fill="black" className="ml-1" />}
                </button>
            </div>

            {/* Lyrics Display */}
            <div className="mt-12 h-24 text-center px-4">
                <motion.p
                    key={currentLyric}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-2xl md:text-3xl text-pink-300 font-serif italic drop-shadow-md"
                >
                    {currentLyric}
                </motion.p>
            </div>

            <audio
                ref={audioRef}
                src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
                onEnded={() => setIsPlaying(false)}
            />

            <button
                onClick={handleNext}
                className="absolute bottom-8 right-8 text-white/50 hover:text-white flex items-center gap-2 group"
            >
                Skip Intro <SkipForward className="group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
    );
};

export default PlaylistIntro;
