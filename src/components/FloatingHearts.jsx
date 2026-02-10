import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const FloatingHearts = () => {
    const [hearts, setHearts] = useState([]);

    useEffect(() => {
        // Generate fixed set of hearts distributed across the screen
        const initialHearts = Array.from({ length: 30 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            scale: 0.5 + Math.random() * 1,
            rotation: Math.random() * 360,
            duration: 3 + Math.random() * 5,
            delay: Math.random() * 2,
        }));
        setHearts(initialHearts);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="absolute text-pink-300 opacity-30"
                    initial={{
                        left: `${heart.x}%`,
                        top: `${heart.y}%`,
                        scale: heart.scale,
                        rotate: heart.rotation
                    }}
                    animate={{
                        y: [0, -15, 0],
                        rotate: [heart.rotation, heart.rotation + 10, heart.rotation - 10, heart.rotation]
                    }}
                    transition={{
                        duration: heart.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: heart.delay
                    }}
                >
                    <Heart fill="currentColor" strokeWidth={0} />
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingHearts;
