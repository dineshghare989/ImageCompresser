import React from 'react';

const Footer = () => {
    return (
        <footer className="w-full mt-20 border-t border-white/10 py-8 text-center glass-card">
            <p className="text-slate-400 text-sm">
                Built with <span className="text-cyan-400 font-medium">React</span> + <span className="text-purple-400 font-medium">Vite</span> + <span className="text-cyan-500 font-medium">Tailwind CSS v4</span>
            </p>
        </footer>
    );
};

export default Footer;
