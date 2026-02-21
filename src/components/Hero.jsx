import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <div className="py-16 text-center px-4">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4"
            >
                Compress Images <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Without Losing Quality</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto"
            >
                Fast. Secure. 100% Browser Based.
            </motion.p>
        </div>
    );
};

export default Hero;
