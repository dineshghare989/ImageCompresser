import React, { useCallback, useState } from 'react';
import { UploadCloud, FileImage } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UploadBox = ({ onFileUpload }) => {
    const [isDragActive, setIsDragActive] = useState(false);

    const handleDragEnter = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith('image/')) {
                onFileUpload(file);
            } else {
                alert("Please upload an image file (JPG, PNG, WEBP)");
            }
        }
    }, [onFileUpload]);

    const handleChange = useCallback((e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.type.startsWith('image/')) {
                onFileUpload(file);
            } else {
                alert("Please upload an image file (JPG, PNG, WEBP)");
            }
        }
    }, [onFileUpload]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`relative w-full p-8 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center transition-all duration-300 ${isDragActive
                    ? 'border-cyan-400 bg-cyan-500/10 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                    : 'border-white/20 hover:border-cyan-500/50 hover:bg-white/5'
                }`}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <input
                type="file"
                accept="image/png, image/jpeg, image/webp"
                onChange={handleChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                title=""
            />
            <motion.div
                animate={{ y: isDragActive ? -10 : 0 }}
                className="bg-white/10 p-4 rounded-full mb-4 text-cyan-400 group-hover:text-cyan-300 transition-colors"
            >
                <UploadCloud size={40} />
            </motion.div>
            <h3 className="text-xl font-semibold mb-2 text-white">Drag & Drop Image Here</h3>
            <p className="text-slate-400 text-sm mb-4">or click to browse files</p>

            <div className="flex items-center gap-2 text-xs text-slate-500 bg-white/5 px-3 py-1.5 rounded-full">
                <FileImage size={14} />
                <span>Supports JPG, PNG, WEBP</span>
            </div>
        </motion.div>
    );
};

export default UploadBox;
