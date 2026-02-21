import React, { useState } from 'react';
import imageCompression from 'browser-image-compression';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Footer from './components/Footer.jsx';
import UploadBox from './components/UploadBox.jsx';
import ImagePreview from './components/ImagePreview.jsx';
import Controls from './components/Controls.jsx';

function App() {
    const [originalFile, setOriginalFile] = useState(null);
    const [originalUrl, setOriginalUrl] = useState('');

    const [compressedFile, setCompressedFile] = useState(null);
    const [compressedUrl, setCompressedUrl] = useState('');

    const [isCompressing, setIsCompressing] = useState(false);
    const [progress, setProgress] = useState(0);

    const [settings, setSettings] = useState({
        quality: 0.8,
        maxWidth: 1920,
        maintainRatio: true,
        convertToWebp: false
    });

    const handleFileUpload = (file) => {
        if (file.size > 10 * 1024 * 1024) {
            alert("File is larger than 10MB. It might take longer to compress.");
        }
        setOriginalFile(file);
        setOriginalUrl(URL.createObjectURL(file));
        setCompressedFile(null);
        setCompressedUrl('');
        setProgress(0);
    };

    const handleCompress = async () => {
        if (!originalFile) return;

        setIsCompressing(true);
        setProgress(0);

        const options = {
            maxSizeMB: Math.max((originalFile.size / (1024 * 1024)) * settings.quality, 0.1),
            maxWidthOrHeight: settings.maxWidth,
            useWebWorker: true,
            initialQuality: settings.quality,
            alwaysKeepResolution: !settings.maintainRatio,
            fileType: settings.convertToWebp ? 'image/webp' : undefined,
            onProgress: (p) => setProgress(p),
        };

        try {
            const resultFile = await imageCompression(originalFile, options);
            setCompressedFile(resultFile);
            setCompressedUrl(URL.createObjectURL(resultFile));
        } catch (error) {
            console.error('Compression error:', error);
            alert('Error during compression. Please try again.');
        } finally {
            setIsCompressing(false);
            setProgress(100);
        }
    };

    // Auto compress when settings change
    React.useEffect(() => {
        if (originalFile && !isCompressing && compressedFile) {
            // Create a small delay to debounce multiple slider movements
            const timer = setTimeout(() => {
                handleCompress();
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [settings]);

    const handleDownload = () => {
        if (!compressedFile || !compressedUrl) return;

        const extension = settings.convertToWebp ? 'webp' : (compressedFile.type === 'image/jpeg' ? 'jpg' : compressedFile.type.split('/')[1]);
        const originalName = originalFile.name.split('.').slice(0, -1).join('.');
        const downloadName = `${originalName}-compressed.${extension}`;

        const link = document.createElement('a');
        link.href = compressedUrl;
        link.download = downloadName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleReset = () => {
        setOriginalFile(null);
        setOriginalUrl('');
        setCompressedFile(null);
        setCompressedUrl('');
        setProgress(0);
        setIsCompressing(false);
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow w-full max-w-6xl mx-auto px-4 relative pb-20">
                <Hero />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="w-full glass-card p-6 md:p-8 rounded-3xl"
                >
                    {!originalFile ? (
                        <UploadBox onFileUpload={handleFileUpload} />
                    ) : (
                        <AnimatePresence mode="wait">
                            <motion.div
                                key="workspace"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="space-y-8"
                            >
                                <ImagePreview
                                    originalFile={originalFile}
                                    originalUrl={originalUrl}
                                    compressedFile={compressedFile}
                                    compressedUrl={compressedUrl}
                                />

                                <Controls
                                    settings={settings}
                                    setSettings={setSettings}
                                    onCompress={handleCompress}
                                    onDownload={handleDownload}
                                    onReset={handleReset}
                                    isCompressing={isCompressing}
                                    progress={progress}
                                    hasCompressed={!!compressedFile}
                                />
                            </motion.div>
                        </AnimatePresence>
                    )}
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}

export default App;
