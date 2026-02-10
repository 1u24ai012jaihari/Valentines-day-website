import React from 'react';
import { motion } from 'framer-motion';

const Bee = () => {
    return (
        <motion.div
            className="absolute z-50 pointer-events-none text-2xl"
            animate={{
                x: [0, 50, -50, 20, 0],
                y: [0, -30, 20, -40, 0],
                rotate: [0, 10, -10, 5, 0]
            }}
            transition={{
                duration: 10,
                ease: "linear",
                repeat: Infinity,
                repeatType: "mirror"
            }}
        >
            🐝
        </motion.div>
    );
};

export default Bee;
