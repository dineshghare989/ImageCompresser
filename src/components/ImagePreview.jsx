import React from 'react';
import { motion } from 'framer-motion';

const formatBytes = (bytes, decimals = 2) => {
    if (!+bytes) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

const ImagePreview = ({ originalFile, originalUrl, compressedFile, compressedUrl }) => {
    if (!originalUrl) return null;

    const originalSize = originalFile?.size || 0;
    const compressedSize = compressedFile?.size || 0;
    const savedBytes = originalSize - compressedSize;
    const savedPercent = originalSize > 0 ? ((savedBytes / originalSize) * 100).toFixed(1) : 0;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {/* Original Image */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-3"
            >
                <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-slate-300 tracking-wider">ORIGINAL</span>
                    <span className="bg-slate-800 text-slate-300 px-2 py-1 rounded text-xs">
                        {formatBytes(originalSize)}
                    </span>
                </div>
                <div className="relative aspect-square md:aspect-[4/3] rounded-xl overflow-hidden glass-card border-white/10 group bg-black/40 flex items-center justify-center">
                    <img
                        src={originalUrl}
                        alt="Original"
                        className="w-full h-full object-contain max-h-[500px]"
                    />
                </div>
            </motion.div>

            {/* Compressed Image */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-3"
            >
                <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-cyan-400 tracking-wider">COMPRESSED</span>
                    <div className="flex gap-2 items-center">
                        {compressedFile && compressedSize < originalSize && (
                            <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-medium">
                                -{savedPercent}%
                            </span>
                        )}
                        <span className="bg-cyan-900/50 text-cyan-300 px-2 py-1 rounded text-xs border border-cyan-500/30">
                            {compressedFile ? formatBytes(compressedSize) : 'Waiting...'}
                        </span>
                    </div>
                </div>
                <div className="relative aspect-square md:aspect-[4/3] rounded-xl overflow-hidden glass-card border-cyan-500/30 group bg-black/40 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                    {compressedUrl ? (
                        <img
                            src={compressedUrl}
                            alt="Compressed preview"
                            className="w-full h-full object-contain max-h-[500px]"
                        />
                    ) : (
                        <div className="text-slate-500 flex flex-col items-center">
                            <span className="text-sm">Ready to compress</span>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default ImagePreview;
