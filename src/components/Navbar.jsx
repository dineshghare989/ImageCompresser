import React from 'react';
import { Image as ImageIcon, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 w-full glass-card border-b border-white/10 p-4"
        >
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="bg-gradient-to-tr from-cyan-500 to-purple-500 p-2 rounded-xl text-white">
                        <ImageIcon size={24} />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">
                        Image<span className="text-cyan-500">Compresser</span>
                    </span>
                </div>

                <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
                >
                    <Github size={24} />
                </a>
            </div>
        </motion.nav>
    );
};

export default Navbar;
