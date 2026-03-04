import { useCountdown } from '../hooks/useCountdown';
import { formatDateART, formatTimeART, formatTimeLocal } from '../data/fixture';

function CountdownUnit({ value, label }) {
    return (
        <div className="flex flex-col items-center">
            <div className="w-full aspect-square flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
                <span className="text-2xl sm:text-3xl md:text-5xl font-black text-primary">
                    {String(value).padStart(2, '0')}
                </span>
            </div>
            <span className="mt-2 md:mt-3 text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-400">
                {label}
            </span>
        </div>
    );
}

export default function Countdown() {
    const { countdown, nextMatch, opponent } = useCountdown();

    if (!nextMatch) {
        return (
            <section className="flex items-center justify-center min-h-[85vh] px-4">
                <h2 className="text-3xl md:text-4xl font-black text-primary text-center uppercase">
                    ¡Todos los partidos jugados! 🏆
                </h2>
            </section>
        );
    }

    return (
        <>
            {/* Hero Section */}
            <section className="relative w-full min-h-[80vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent z-10"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 via-transparent to-background-dark/80 z-10"></div>
                    <img
                        alt="Estadio de fútbol moderno"
                        className="w-full h-full object-cover opacity-40"
                        src="/images/stadium-bg.png"
                    />
                </div>

                {/* Subtle sun accent */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
                    <span className="material-symbols-outlined text-primary" style={{ fontSize: '500px' }}>brightness_7</span>
                </div>

                <div className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 text-center flex flex-col items-center gap-6 md:gap-8 py-8">
                    {/* Logo */}
                    <img
                        src="/images/ziesta-logo.svg"
                        alt="Ziesta TV"
                        className="h-8 sm:h-10 md:h-12 mb-2"
                        style={{ filter: 'brightness(0) invert(1)' }}
                    />

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-albiceleste/20 border border-albiceleste/30 text-albiceleste text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em]">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-albiceleste opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-albiceleste"></span>
                        </span>
                        Camino a la Gloria • World Cup 2026
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter uppercase leading-tight text-center">
                        <span className="block drop-shadow-lg">ARGENTINA</span>
                        <span className="text-primary italic block text-3xl sm:text-5xl md:text-6xl my-2 sm:my-4 drop-shadow-md">VS</span>
                        <span className="block drop-shadow-lg">{opponent?.name?.toUpperCase()}</span>
                    </h1>

                    {/* Countdown */}
                    <div className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-6 w-full max-w-xs sm:max-w-md md:max-w-2xl mx-auto">
                        <CountdownUnit value={countdown.days} label="Días" />
                        <CountdownUnit value={countdown.hours} label="Horas" />
                        <CountdownUnit value={countdown.minutes} label="Minutos" />
                        <CountdownUnit value={countdown.seconds} label="Segundos" />
                    </div>

                    {/* CTA - Ver Streaming only */}
                    <a
                        href="https://www.youtube.com/@ZiestaTV"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-xl bg-red-600 text-white font-black text-base sm:text-lg uppercase tracking-tight hover:bg-red-500 hover:scale-105 transition-all shadow-lg shadow-red-600/20 cursor-pointer"
                    >
                        <span className="material-symbols-outlined">play_arrow</span>
                        Ver Streaming
                    </a>
                </div>
            </section>

            {/* Match Details Section */}
            <section className="py-16 sm:py-20 md:py-28 px-4 sm:px-6">
                <div className="max-w-5xl mx-auto">
                    {/* Section header - centered */}
                    <div className="text-center mb-10 md:mb-14">
                        <h3 className="text-primary font-bold uppercase tracking-widest text-xs sm:text-sm mb-3">Detalles del Encuentro</h3>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase leading-none">
                            Fase de Grupos
                        </h2>
                        <p className="text-albiceleste text-xl sm:text-2xl md:text-3xl font-black mt-2">Fecha 1</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
                        {/* Left - Details cards */}
                        <div className="w-full max-w-lg mx-auto lg:mx-0 space-y-5 md:space-y-6">
                            {/* Location */}
                            <div className="flex items-start gap-4 p-5 md:p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                                <span className="material-symbols-outlined text-primary text-2xl md:text-3xl shrink-0">location_on</span>
                                <div>
                                    <p className="text-slate-400 text-xs sm:text-sm font-medium">Sede</p>
                                    <p className="text-lg md:text-xl font-bold text-white">{nextMatch.stadium}</p>
                                    <p className="text-slate-500 text-xs sm:text-sm">{nextMatch.city}, USA</p>
                                </div>
                            </div>

                            {/* Date */}
                            <div className="flex items-start gap-4 p-5 md:p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                                <span className="material-symbols-outlined text-primary text-2xl md:text-3xl shrink-0">calendar_month</span>
                                <div>
                                    <p className="text-slate-400 text-xs sm:text-sm font-medium">Fecha</p>
                                    <p className="text-lg md:text-xl font-bold text-white">{formatDateART(nextMatch.date)}</p>
                                </div>
                            </div>

                            {/* Time dual */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                                <div className="flex items-start gap-3 md:gap-4 p-5 md:p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                                    <span className="material-symbols-outlined text-albiceleste text-2xl md:text-3xl shrink-0">schedule</span>
                                    <div>
                                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Hora Argentina</p>
                                        <p className="text-lg md:text-xl font-black text-white">{formatTimeART(nextMatch.date)} HS</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 md:gap-4 p-5 md:p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                                    <span className="material-symbols-outlined text-slate-500 text-2xl md:text-3xl shrink-0">schedule</span>
                                    <div>
                                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Hora Local</p>
                                        <p className="text-lg md:text-xl font-black text-white">{formatTimeLocal(nextMatch.date, nextMatch.city)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right - Flags visual */}
                        <div className="relative group flex justify-center">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-albiceleste rounded-3xl blur opacity-20 group-hover:opacity-35 transition duration-1000"></div>
                            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-white/[0.03] p-8 sm:p-10 md:p-14 flex flex-col items-center justify-center min-h-[280px] sm:min-h-[320px] md:min-h-[380px] w-full max-w-lg mx-auto">
                                <div className="flex items-center gap-6 sm:gap-8 md:gap-12 mb-6 md:mb-10">
                                    <div className="flex flex-col items-center gap-2 md:gap-3">
                                        <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-full bg-albiceleste/20 border-2 border-albiceleste/30 flex items-center justify-center p-1">
                                            <img src="https://hatscripts.github.io/circle-flags/flags/ar.svg" alt="Argentina" className="w-full h-full object-cover rounded-full shadow-md" />
                                        </div>
                                        <span className="font-black text-white uppercase text-xs sm:text-sm">Argentina</span>
                                    </div>
                                    <span className="text-2xl sm:text-3xl md:text-5xl font-black text-primary italic">VS</span>
                                    <div className="flex flex-col items-center gap-2 md:gap-3">
                                        <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-full bg-slate-700/50 border-2 border-slate-600 flex items-center justify-center p-1">
                                            {opponent?.iso && opponent.iso !== 'xx' ? (
                                                <img src={`https://hatscripts.github.io/circle-flags/flags/${opponent.iso}.svg`} alt={opponent.name} className="w-full h-full object-cover rounded-full shadow-md" />
                                            ) : (
                                                <span className="text-4xl sm:text-5xl md:text-7xl">{opponent?.flag}</span>
                                            )}
                                        </div>
                                        <span className="font-black text-white uppercase text-xs sm:text-sm">{opponent?.name}</span>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="text-xl md:text-2xl font-black text-white">{nextMatch.city}</p>
                                    <p className="text-slate-400 text-xs sm:text-sm">{nextMatch.stadium}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
