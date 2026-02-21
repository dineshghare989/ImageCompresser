import React from 'react';

const Controls = ({ settings, setSettings, onCompress, onDownload, onReset, isCompressing, progress, hasCompressed }) => {
    return (
        <div className="mt-8 space-y-6 bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-lg font-semibold text-white">Compression Settings</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Sliders */}
                <div className="space-y-6">
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <label className="text-slate-300">Quality</label>
                            <span className="text-cyan-400 font-medium">{Math.round(settings.quality * 100)}%</span>
                        </div>
                        <input
                            type="range"
                            min="0.1"
                            max="1"
                            step="0.1"
                            value={settings.quality}
                            onChange={(e) => setSettings({ ...settings, quality: parseFloat(e.target.value) })}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <label className="text-slate-300">Max Width</label>
                            <span className="text-purple-400 font-medium">{settings.maxWidth}px</span>
                        </div>
                        <input
                            type="range"
                            min="100"
                            max="4000"
                            step="100"
                            value={settings.maxWidth}
                            onChange={(e) => setSettings({ ...settings, maxWidth: parseInt(e.target.value) })}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                        />
                    </div>
                </div>

                {/* Toggles */}
                <div className="space-y-4 flex flex-col justify-center">
                    <label className="flex items-center cursor-pointer gap-3 p-2 hover:bg-white/5 rounded-lg transition-colors">
                        <div className="relative">
                            <input
                                type="checkbox"
                                className="sr-only"
                                checked={settings.maintainRatio}
                                onChange={(e) => setSettings({ ...settings, maintainRatio: e.target.checked })}
                            />
                            <div className={`block w-10 h-6 rounded-full transition-colors ${settings.maintainRatio ? 'bg-cyan-500' : 'bg-slate-700'}`}></div>
                            <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${settings.maintainRatio ? 'transform translate-x-4' : ''}`}></div>
                        </div>
                        <span className="text-sm font-medium text-slate-300">Maintain Aspect Ratio</span>
                    </label>

                    <label className="flex items-center cursor-pointer gap-3 p-2 hover:bg-white/5 rounded-lg transition-colors">
                        <div className="relative">
                            <input
                                type="checkbox"
                                className="sr-only"
                                checked={settings.convertToWebp}
                                onChange={(e) => setSettings({ ...settings, convertToWebp: e.target.checked })}
                            />
                            <div className={`block w-10 h-6 rounded-full transition-colors ${settings.convertToWebp ? 'bg-purple-500' : 'bg-slate-700'}`}></div>
                            <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${settings.convertToWebp ? 'transform translate-x-4' : ''}`}></div>
                        </div>
                        <span className="text-sm font-medium text-slate-300">Convert to WebP</span>
                    </label>
                </div>
            </div>

            {isCompressing && (
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-4">
                    <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 mt-4 border-t border-white/10">
                <button
                    onClick={onCompress}
                    disabled={isCompressing}
                    className="flex-1 py-3 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-purple-500 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                >
                    {isCompressing ? 'Compressing...' : 'Compress Image'}
                </button>

                <button
                    onClick={onDownload}
                    disabled={!hasCompressed || isCompressing}
                    className="flex-1 py-3 px-6 rounded-xl font-bold text-white bg-cyan-600 hover:bg-cyan-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                >
                    Download
                </button>

                <button
                    onClick={onReset}
                    className="py-3 px-6 rounded-xl font-bold text-red-400 border border-red-500/30 hover:bg-red-500/10 transition-colors transform hover:scale-[1.02] active:scale-[0.98]"
                >
                    Reset
                </button>
            </div>
        </div>
    );
};

export default Controls;
