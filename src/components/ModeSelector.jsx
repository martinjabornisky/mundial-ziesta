import React from 'react';

export default function ModeSelector({ mode, setMode }) {
    return (
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 mb-8 md:mb-10 p-4 rounded-xl bg-white/5 border border-white/10">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">visibility</span>
                Modo:
            </span>
            <div className="flex gap-2">
                {['hincha', 'fanatico', 'enfermo'].map(m => (
                    <button
                        key={m}
                        onClick={() => setMode(m)}
                        className={`px-4 sm:px-6 py-2 rounded-lg text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer ${mode === m
                                ? 'bg-primary text-background-dark shadow-lg shadow-primary/20 scale-105'
                                : 'bg-background-dark text-slate-400 border border-white/10 hover:bg-white/5 hover:text-white'
                            }`}
                    >
                        {m}
                    </button>
                ))}
            </div>
            <p className="w-full text-center sm:text-left sm:flex-1 text-[11px] sm:text-xs text-slate-400 mt-2 sm:mt-0 italic">
                {mode === 'hincha' && 'Solo predecís los partidos de Argentina; los de los demás equipos se pueden simular al azar con probabilidades.'}
                {mode === 'fanatico' && 'Predecís los partidos del Grupo J y los cruces de "Potencias" (Pot 1 vs Pot 2). El resto es al azar.'}
                {mode === 'enfermo' && 'Podes predecir manualmente el resultado de absolutamente todos los partidos del mundial.'}
            </p>
        </div>
    );
}
