import { ARGENTINA_MATCHES, getTeamByCode, formatDateART, formatTimeART, formatTimeLocal } from '../data/fixture';

function MatchCard({ match, index }) {
    const isArgHome = match.team1 === "ARG";
    const opponentCode = isArgHome ? match.team2 : match.team1;
    const opponent = getTeamByCode(opponentCode);

    return (
        <div
            className="group bg-white/[0.03] border border-white/5 rounded-2xl p-5 sm:p-6 md:p-8 hover:bg-primary/5 hover:border-primary/20 transition-all animate-fade-in-up"
            style={{ animationDelay: `${index * 120}ms` }}
        >
            <div className="flex flex-col gap-6 md:gap-0 md:flex-row md:items-center md:justify-between">
                {/* Left - Match info */}
                <div className="flex-1 flex flex-col items-center">
                    {/* Date & time */}
                    <div className="flex flex-wrap items-center justify-center gap-2 text-primary text-xs sm:text-sm font-semibold mb-5 md:mb-6">
                        <span className="material-symbols-outlined text-sm">event</span>
                        {formatDateART(match.date)}
                        <span className="mx-1 text-primary/30">•</span>
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        {formatTimeART(match.date)} ARG
                    </div>

                    {/* Teams */}
                    <div className="flex items-center justify-center gap-8 sm:gap-10 md:gap-14">
                        {/* Team 1 */}
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full bg-albiceleste/15 flex items-center justify-center border-2 border-albiceleste/25 p-1">
                                {isArgHome ? (
                                    <img src="https://hatscripts.github.io/circle-flags/flags/ar.svg" alt="Argentina" className="w-full h-full object-cover rounded-full shadow-md" />
                                ) : opponent?.iso && opponent.iso !== 'xx' ? (
                                    <img src={`https://hatscripts.github.io/circle-flags/flags/${opponent.iso}.svg`} alt={opponent.name} className="w-full h-full object-cover rounded-full shadow-md" />
                                ) : (
                                    <span className="text-3xl sm:text-4xl md:text-5xl">{opponent?.flag}</span>
                                )}
                            </div>
                            <span className="font-bold text-slate-100 text-[11px] sm:text-xs md:text-sm text-center uppercase tracking-wide">
                                {isArgHome ? 'Argentina' : opponent.name}
                            </span>
                        </div>

                        <div className="text-2xl sm:text-3xl font-black text-primary italic">VS</div>

                        {/* Team 2 */}
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full bg-slate-700/40 flex items-center justify-center border-2 border-slate-600/50 p-1">
                                {!isArgHome ? (
                                    <img src="https://hatscripts.github.io/circle-flags/flags/ar.svg" alt="Argentina" className="w-full h-full object-cover rounded-full shadow-md" />
                                ) : opponent?.iso && opponent.iso !== 'xx' ? (
                                    <img src={`https://hatscripts.github.io/circle-flags/flags/${opponent.iso}.svg`} alt={opponent.name} className="w-full h-full object-cover rounded-full shadow-md" />
                                ) : (
                                    <span className="text-3xl sm:text-4xl md:text-5xl">{opponent?.flag}</span>
                                )}
                            </div>
                            <span className="font-bold text-slate-100 text-[11px] sm:text-xs md:text-sm text-center uppercase tracking-wide">
                                {isArgHome ? opponent.name : 'Argentina'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right - Location */}
                <div className="md:w-56 lg:w-64 flex flex-col items-center md:items-start border-t md:border-t-0 md:border-l border-white/5 pt-5 md:pt-0 md:pl-8 lg:pl-10">
                    <div className="flex items-start gap-3 mb-3">
                        <span className="material-symbols-outlined text-primary mt-0.5 shrink-0">location_on</span>
                        <div>
                            <p className="font-bold text-slate-100 text-sm md:text-base">{match.city}</p>
                            <p className="text-xs sm:text-sm text-slate-400">{match.stadium}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        {formatTimeLocal(match.date, match.city)} (Local)
                    </div>
                    <button className="w-full py-2.5 bg-white/5 text-slate-200 rounded-lg font-semibold hover:bg-primary/10 hover:text-primary transition-all border border-white/10 text-xs sm:text-sm cursor-pointer">
                        Ver Detalles
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function FixtureCards() {
    return (
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
            {/* Header */}
            <div className="flex flex-col items-center text-center gap-3 md:gap-4 mb-10 md:mb-14">
                <div className="flex items-center gap-3 mb-1">
                    <span className="px-3 py-1 bg-albiceleste/20 text-albiceleste text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-full">
                        Actual Campeón
                    </span>
                    <span className="text-slate-400 text-xs sm:text-sm">Grupo J</span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 tracking-tight">
                    Fixture de Argentina
                </h1>
                <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-md">
                    Camino a la defensa del título • Copa del Mundo 2026
                </p>
            </div>

            {/* Phase tabs */}
            <div className="flex justify-center gap-1 sm:gap-2 border-b border-white/5 mb-10 md:mb-14 overflow-x-auto pb-0 scrollbar-hide">
                <button className="shrink-0 px-3 sm:px-5 md:px-6 py-3 sm:py-4 text-primary font-bold border-b-2 border-primary text-[11px] sm:text-xs md:text-sm cursor-pointer whitespace-nowrap">
                    Fase de Grupos
                </button>
                <button className="shrink-0 px-3 sm:px-5 md:px-6 py-3 sm:py-4 text-slate-500 font-medium hover:text-slate-200 transition-colors text-[11px] sm:text-xs md:text-sm cursor-pointer whitespace-nowrap">
                    16avos de Final
                </button>
                <button className="shrink-0 px-3 sm:px-5 md:px-6 py-3 sm:py-4 text-slate-500 font-medium hover:text-slate-200 transition-colors text-[11px] sm:text-xs md:text-sm cursor-pointer whitespace-nowrap">
                    Octavos de Final
                </button>
                <button className="shrink-0 px-3 sm:px-5 md:px-6 py-3 sm:py-4 text-slate-500 font-medium hover:text-slate-200 transition-colors text-[11px] sm:text-xs md:text-sm cursor-pointer whitespace-nowrap">
                    Cuartos de Final
                </button>
                <button className="shrink-0 px-3 sm:px-5 md:px-6 py-3 sm:py-4 text-slate-500 font-medium hover:text-slate-200 transition-colors text-[11px] sm:text-xs md:text-sm cursor-pointer whitespace-nowrap">
                    Posiciones
                </button>
            </div>

            {/* Match cards */}
            <div className="flex flex-col gap-5 sm:gap-6 md:gap-8">
                {ARGENTINA_MATCHES.map((match, idx) => (
                    <MatchCard key={idx} match={match} index={idx} />
                ))}
            </div>
        </div>
    );
}
