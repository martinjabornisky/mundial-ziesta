import React, { useState, useMemo, useEffect } from 'react';
import { GROUP_LETTERS, GROUPS, getMatchesByGroup } from '../data/fixture';
import { calculateGroupStandings, isGroupComplete, generateR32Bracket, getKnockoutWinner } from '../utils/simulator';
import { canEditGroupMatch, canEditKnockoutMatch, getRandomScore, getTeamPotIndex } from '../utils/simulationLogic';
import ModeSelector from './ModeSelector';

export const STAGES = [
    { key: 'groups', label: 'Grupos', icon: '🏆' },
    { key: 'r32', label: '16avos', icon: '⚡' },
    { key: 'r16', label: 'Octavos', icon: '🔥' },
    { key: 'qf', label: 'Cuartos', icon: '⚔️' },
    { key: 'sf', label: 'Semis', icon: '💫' },
    { key: 'final', label: 'Final', icon: '👑' },
    { key: 'champion', label: 'Campeón', icon: '⭐' }
];

const TAROTISTA_PHRASES = [
    '"La luna llena ilumina el estadio... ¡hacé tu predicción!"',
    '"Las estrellas se alinean para los valientes..."',
    '"El destino del balón está en tus manos..."',
    '"Los astros dicen que hoy hay goles..."',
    '"Veo gloria en tu futuro futbolístico..."',
];

export default function TarotSimulator() {
    const [mode, setMode] = useState('hincha');
    const [stage, setStage] = useState('groups');
    const [activeGroup, setActiveGroup] = useState('A');
    const [scores, setScores] = useState({});
    const [knockoutScores, setKnockoutScores] = useState({});
    const [knockoutData, setKnockoutData] = useState({});
    const [champion, setChampion] = useState(null);
    const [phrase] = useState(() => TAROTISTA_PHRASES[Math.floor(Math.random() * TAROTISTA_PHRASES.length)]);

    const toSimScores = (scoresMap, groupKey) => {
        const result = {};
        Object.keys(scoresMap).forEach(key => {
            if (key.startsWith(groupKey + '-')) {
                const s = scoresMap[key];
                if (s && s.home !== '' && s.away !== '') {
                    result[key] = { score1: s.home, score2: s.away };
                }
            }
        });
        return result;
    };

    const groupMatches = useMemo(() => getMatchesByGroup(activeGroup), [activeGroup]);
    const standings = useMemo(() => {
        return calculateGroupStandings(activeGroup, toSimScores(scores, activeGroup));
    }, [activeGroup, scores]);

    const allGroupsComplete = useMemo(() => {
        return GROUP_LETTERS.every(letter => isGroupComplete(letter, toSimScores(scores, letter)));
    }, [scores]);

    useEffect(() => {
        if (stage === 'groups' && allGroupsComplete && !knockoutData.r32) {
            const allStandings = {};
            GROUP_LETTERS.forEach(letter => {
                allStandings[letter] = calculateGroupStandings(letter, toSimScores(scores, letter));
            });
            const r32Matches = generateR32Bracket(allStandings);
            setKnockoutData({ r32: r32Matches });
            setStage('r32');
        }
    }, [allGroupsComplete, stage, scores, knockoutData]);

    const handleScoreChange = (key, side, value) => {
        const num = value === '' ? '' : Math.max(0, parseInt(value) || 0);
        setScores(prev => ({ ...prev, [key]: { ...prev[key], home: prev[key]?.home ?? '', away: prev[key]?.away ?? '', [side]: num } }));
    };

    const handleKnockoutScore = (matchIdx, side, value) => {
        const stageKey = `${stage}-${matchIdx}`;
        const num = value === '' ? '' : Math.max(0, parseInt(value) || 0);
        setKnockoutScores(prev => ({ ...prev, [stageKey]: { ...prev[stageKey], home: prev[stageKey]?.home ?? '', away: prev[stageKey]?.away ?? '', [side]: num } }));
    };

    const handleRandomizeGroupMatch = (matchIdx) => {
        const match = groupMatches[matchIdx];
        const key = `${activeGroup}-${matchIdx}`;
        const t1 = getTeamPotIndex(activeGroup, match.team1);
        const t2 = getTeamPotIndex(activeGroup, match.team2);
        const { home, away } = getRandomScore(t1, t2, false);
        setScores(prev => ({
            ...prev,
            [key]: { home, away }
        }));
    };

    const handleRandomizeKnockoutMatch = (matchIdx) => {
        const stageKey = `${stage}-${matchIdx}`;
        const { home, away } = getRandomScore(1, 1, true);
        setKnockoutScores(prev => ({
            ...prev,
            [stageKey]: { home, away }
        }));
    };

    const handleAutofillGroup = () => {
        const newScores = { ...scores };
        groupMatches.forEach((match, i) => {
            const key = `${activeGroup}-${i}`;
            if (!newScores[key] || newScores[key].home === '' || newScores[key].away === '') {
                const t1 = getTeamPotIndex(activeGroup, match.team1);
                const t2 = getTeamPotIndex(activeGroup, match.team2);
                const { home, away } = getRandomScore(t1, t2, false);
                newScores[key] = { home, away };
            }
        });
        setScores(newScores);

        const nextIdx = GROUP_LETTERS.indexOf(activeGroup) + 1;
        if (nextIdx < GROUP_LETTERS.length) {
            setTimeout(() => setActiveGroup(GROUP_LETTERS[nextIdx]), 200);
        }
    };

    const handleAutofillAllGroups = () => {
        const newScores = { ...scores };
        GROUP_LETTERS.forEach(groupKey => {
            const matches = getMatchesByGroup(groupKey);
            matches.forEach((match, i) => {
                const key = `${groupKey}-${i}`;
                if (!newScores[key] || newScores[key].home === '' || newScores[key].away === '') {
                    const t1 = getTeamPotIndex(groupKey, match.team1);
                    const t2 = getTeamPotIndex(groupKey, match.team2);
                    const { home, away } = getRandomScore(t1, t2, false);
                    newScores[key] = { home, away };
                }
            });
        });
        setScores(newScores);
    };

    const handleAutofillKnockout = () => {
        const newScores = { ...knockoutScores };
        const matches = knockoutData[stage] || [];
        matches.forEach((match, i) => {
            const stageKey = `${stage}-${i}`;
            if (!newScores[stageKey] || newScores[stageKey].home === '' || newScores[stageKey].away === '') {
                const { home, away } = getRandomScore(1, 1, true);
                newScores[stageKey] = { home, away };
            }
        });
        setKnockoutScores(newScores);
    };

    const advanceKnockout = () => {
        const currentMatches = knockoutData[stage];
        if (!currentMatches) return;
        const winners = currentMatches.map((match, i) => {
            const key = `${stage}-${i}`;
            const sc = knockoutScores[key];
            if (!sc || sc.home === '' || sc.away === '') return null;
            const result = getKnockoutWinner({ score1: sc.home, score2: sc.away });
            if (!result) return null;
            return result === 'team1' ? match.team1 : match.team2;
        });
        if (winners.some(w => w === null)) return;

        const nextStages = { r32: 'r16', r16: 'qf', qf: 'sf', sf: 'final' };
        const next = nextStages[stage];
        if (next === undefined && stage === 'final') {
            setChampion(winners[0]);
            setStage('champion');
            try { import('canvas-confetti').then(m => { m.default({ particleCount: 200, spread: 120, origin: { y: 0.6 } }); setTimeout(() => m.default({ particleCount: 150, spread: 100, origin: { y: 0.5 } }), 800); }); } catch (e) { }
            return;
        }
        const nextMatches = [];
        for (let i = 0; i < winners.length; i += 2) {
            nextMatches.push({ team1: winners[i], team2: winners[i + 1] || winners[i] });
        }
        setKnockoutData(prev => ({ ...prev, [next]: nextMatches }));
        setStage(next);
    };

    const resetAll = () => {
        setScores({});
        setKnockoutScores({});
        setKnockoutData({});
        setChampion(null);
        setStage('groups');
        setActiveGroup('A');
    };

    return (
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-16">
            {/* Hero */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-5 md:gap-6 mb-10 md:mb-12">
                <div className="flex items-center gap-4 text-center sm:text-left">
                    <div className="p-3 bg-primary rounded-xl text-background-dark shadow-lg shadow-primary/20">
                        <span className="material-symbols-outlined text-3xl md:text-4xl">trophy</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight">Probá suerte</h1>
                </div>
                <button onClick={resetAll} className="bg-primary text-background-dark px-6 py-2.5 rounded-lg font-bold text-sm hover:scale-105 transition-transform flex items-center gap-2 cursor-pointer">
                    <span className="material-symbols-outlined text-lg">restart_alt</span> Reiniciar
                </button>
            </div>

            {/* Tarotista */}
            <div className="mb-8">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8 relative overflow-hidden">
                    <div className="absolute -right-10 -top-10 text-primary/10">
                        <span className="material-symbols-outlined" style={{ fontSize: '160px' }}>glass_cup</span>
                    </div>
                    <div className="flex items-center gap-5 relative z-10">
                        <div className="size-14 md:size-16 shrink-0 rounded-full bg-primary flex items-center justify-center text-background-dark shadow-xl">
                            <span className="material-symbols-outlined text-3xl md:text-4xl">glass_cup</span>
                        </div>
                        <div>
                            <p className="text-primary text-lg md:text-xl font-bold uppercase tracking-wider">Tarotista</p>
                            <p className="text-slate-300 text-base md:text-lg font-medium italic">{phrase}</p>
                        </div>
                    </div>
                </div>
            </div>

            <ModeSelector mode={mode} setMode={setMode} />

            {/* Stage progress */}
            <div className="flex gap-2 sm:gap-3 mb-8 md:mb-10 overflow-x-auto pb-2 scrollbar-hide">
                {STAGES.map(s => (
                    <span
                        key={s.key}
                        className={`shrink-0 px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider whitespace-nowrap ${stage === s.key
                            ? 'bg-primary text-background-dark shadow-lg shadow-primary/20'
                            : s.key === 'champion' && champion
                                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                : 'text-slate-500 bg-white/5 border border-white/5'
                            }`}>
                        {s.icon} {s.label}
                    </span>
                ))}
            </div>

            {/* GROUP STAGE */}
            {stage === 'groups' && (
                <>
                    {/* Group tabs */}
                    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 md:mb-10">
                        {GROUP_LETTERS.map(letter => {
                            const complete = isGroupComplete(letter, toSimScores(scores, letter));
                            return (
                                <button
                                    key={letter}
                                    onClick={() => setActiveGroup(letter)}
                                    className={`flex h-9 sm:h-10 shrink-0 items-center justify-center rounded-lg px-4 sm:px-5 md:px-6 font-medium cursor-pointer transition-all text-xs sm:text-sm ${activeGroup === letter
                                        ? 'bg-primary border border-primary text-background-dark font-bold shadow-lg shadow-primary/20'
                                        : complete
                                            ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                                            : 'bg-white/5 border border-white/10 text-slate-400 hover:bg-primary/10'
                                        }`}>
                                    Grupo {letter}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex justify-between items-center mb-6">
                        <button onClick={handleAutofillGroup} className="bg-slate-800 text-slate-300 hover:text-white px-4 py-2 border border-white/10 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-2 hover:bg-slate-700 transition">
                            <span className="material-symbols-outlined text-base">casino</span> Simular Grupo
                        </button>
                        <button onClick={handleAutofillAllGroups} className="text-primary hover:text-yellow-400 text-xs sm:text-sm font-bold flex items-center gap-1 underline underline-offset-4">
                            Simular Todos los Grupos
                        </button>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8 md:gap-10">
                        {/* Match cards */}
                        <div className="lg:col-span-2 space-y-5 md:space-y-6">
                            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-2">
                                <h3 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">sports_soccer</span>
                                    Partidos - Grupo {activeGroup}
                                </h3>
                                <span className="text-[10px] sm:text-xs text-slate-500 font-medium uppercase tracking-widest">Fase de Grupos</span>
                            </div>

                            {groupMatches.map((match, i) => {
                                const key = `${activeGroup}-${i}`;
                                const t1 = GROUPS[activeGroup]?.teams?.find(t => t.code === match.team1) || { name: match.team1, flag: '🏳️' };
                                const t2 = GROUPS[activeGroup]?.teams?.find(t => t.code === match.team2) || { name: match.team2, flag: '🏳️' };
                                const editable = canEditGroupMatch(mode, activeGroup, match);

                                return (
                                    <div key={key} className={`bg-white/[0.03] border ${editable ? 'border-primary/20' : 'border-white/5 opacity-75'} rounded-xl p-4 sm:p-5 hover:bg-primary/5 transition-colors relative`}>
                                        <div className="flex items-center justify-between gap-2 sm:gap-4 relative z-10 w-full">
                                            <div className="flex-1 flex items-center justify-end gap-2 sm:gap-3">
                                                <span className="text-sm sm:text-base md:text-lg font-bold hidden sm:block text-right">{t1.name}</span>
                                                <div className="size-10 sm:size-12 shrink-0 rounded-full bg-slate-800 flex items-center justify-center border-2 border-primary/20 p-0.5">
                                                    {t1.iso && t1.iso !== 'xx' ? (
                                                        <img src={`https://hatscripts.github.io/circle-flags/flags/${t1.iso}.svg`} className="w-full h-full object-cover rounded-full" alt={t1.name} />
                                                    ) : (
                                                        <span className="text-xl sm:text-2xl">{t1.flag}</span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-1.5 sm:gap-2">
                                                <input
                                                    type="number" min="0" placeholder="-" disabled={!editable}
                                                    value={scores[key]?.home ?? ''}
                                                    onChange={e => handleScoreChange(key, 'home', e.target.value)}
                                                    className="w-9 h-9 sm:w-11 sm:h-11 bg-background-dark border border-primary/30 rounded-lg text-center text-base sm:text-lg font-black text-primary disabled:opacity-50 disabled:bg-black/50 outline-none"
                                                />
                                                <span className="text-slate-500 font-bold text-[10px] sm:text-xs">VS</span>
                                                <input
                                                    type="number" min="0" placeholder="-" disabled={!editable}
                                                    value={scores[key]?.away ?? ''}
                                                    onChange={e => handleScoreChange(key, 'away', e.target.value)}
                                                    className="w-9 h-9 sm:w-11 sm:h-11 bg-background-dark border border-primary/30 rounded-lg text-center text-base sm:text-lg font-black text-primary disabled:opacity-50 disabled:bg-black/50 outline-none"
                                                />
                                            </div>

                                            <div className="flex-1 flex items-center justify-start gap-2 sm:gap-3">
                                                <div className="size-10 sm:size-12 shrink-0 rounded-full bg-slate-800 flex items-center justify-center border-2 border-primary/20 p-0.5">
                                                    {t2.iso && t2.iso !== 'xx' ? (
                                                        <img src={`https://hatscripts.github.io/circle-flags/flags/${t2.iso}.svg`} className="w-full h-full object-cover rounded-full" alt={t2.name} />
                                                    ) : (
                                                        <span className="text-xl sm:text-2xl">{t2.flag}</span>
                                                    )}
                                                </div>
                                                <span className="text-sm sm:text-base md:text-lg font-bold hidden sm:block text-left">{t2.name}</span>
                                            </div>

                                            <button onClick={() => handleRandomizeGroupMatch(i)} className="absolute -right-2 sm:-right-6 top-1/2 -translate-y-1/2 text-slate-500 hover:text-primary transition-colors p-1" title="Resultado Aleatorio">
                                                <span className="material-symbols-outlined text-lg sm:text-xl">casino</span>
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Standings */}
                        <div className="lg:col-span-1">
                            <div className="bg-white/[0.03] border border-white/5 rounded-xl overflow-hidden shadow-2xl sticky top-24">
                                <div className="bg-primary px-5 sm:px-6 py-4">
                                    <h3 className="text-background-dark font-black text-base md:text-lg uppercase flex items-center gap-2">
                                        <span className="material-symbols-outlined">leaderboard</span>
                                        Posiciones Grupo {activeGroup}
                                    </h3>
                                </div>
                                <div className="p-2 overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead>
                                            <tr className="text-slate-500 uppercase text-[10px] font-bold tracking-widest border-b border-white/5">
                                                <th className="px-3 py-3">Equipo</th>
                                                <th className="px-2 py-3 text-center">PJ</th>
                                                <th className="px-2 py-3 text-center">G</th>
                                                <th className="px-2 py-3 text-center">E</th>
                                                <th className="px-2 py-3 text-center">P</th>
                                                <th className="px-2 py-3 text-center">GD</th>
                                                <th className="px-2 py-3 text-center text-primary">Pts</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/[0.03]">
                                            {standings.map((team, idx) => (
                                                <tr key={team.code} className="hover:bg-primary/5 transition-colors">
                                                    <td className="px-3 py-3.5 flex items-center gap-2">
                                                        <div className={`w-1 h-4 rounded-full shrink-0 ${idx < 2 ? 'bg-green-500' : idx === 2 ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                                                        {team.iso && team.iso !== 'xx' ? (
                                                            <img src={`https://hatscripts.github.io/circle-flags/flags/${team.iso}.svg`} className="w-5 h-5 mr-1 rounded-full shadow-sm shrink-0" alt={team.name} />
                                                        ) : (
                                                            <span className="text-lg mr-1 shrink-0">{team.flag}</span>
                                                        )}
                                                        <span className="font-bold text-[10px] sm:text-xs leading-none">{team.name}</span>
                                                    </td>
                                                    <td className="px-2 py-3.5 text-center font-medium">{team.played}</td>
                                                    <td className="px-2 py-3.5 text-center">{team.won}</td>
                                                    <td className="px-2 py-3.5 text-center">{team.drawn}</td>
                                                    <td className="px-2 py-3.5 text-center">{team.lost}</td>
                                                    <td className="px-2 py-3.5 text-center">{team.goalDiff}</td>
                                                    <td className="px-2 py-3.5 text-center font-bold text-primary">{team.points}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="p-4 bg-primary/5 border-t border-white/5">
                                    <div className="flex items-center gap-4 text-[10px] text-slate-500 font-bold uppercase">
                                        <div className="flex items-center gap-1"><div className="size-2 bg-green-500 rounded-full"></div> Clasifica</div>
                                        <div className="flex items-center gap-1"><div className="size-2 bg-yellow-500 rounded-full"></div> Posible 3°</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* KNOCKOUT STAGES */}
            {stage !== 'groups' && stage !== 'champion' && knockoutData[stage] && (
                <div className="space-y-6 md:space-y-8 animate-fade-in-up">
                    <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <h3 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">sports_soccer</span>
                            {STAGES.find(s => s.key === stage)?.label}
                        </h3>
                        <div className="flex items-center gap-4">
                            <button onClick={handleAutofillKnockout} className="bg-slate-800 text-slate-300 hover:text-white px-3 sm:px-4 py-1.5 sm:py-2 border border-white/10 rounded-lg text-[10px] sm:text-xs font-bold flex items-center gap-2 hover:bg-slate-700 transition">
                                <span className="material-symbols-outlined text-sm sm:text-base">casino</span> Autocompletar
                            </button>
                            <span className="text-[10px] sm:text-xs text-slate-500 font-medium uppercase tracking-widest">{knockoutData[stage].length} partidos</span>
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                        {knockoutData[stage].map((match, i) => {
                            const stageKey = `${stage}-${i}`;
                            const editable = canEditKnockoutMatch(mode, match);
                            return (
                                <div key={stageKey} className={`bg-white/[0.03] border ${editable ? 'border-primary/20' : 'border-white/5 opacity-80'} rounded-xl p-3 sm:p-5 hover:bg-primary/5 transition-colors relative`}>
                                    <div className="flex items-center justify-between gap-2 sm:gap-3 w-full pr-4 sm:pr-6 relative z-10">
                                        <div className="flex-1 flex items-center justify-end gap-1.5 sm:gap-2 min-w-0">
                                            <span className="text-[10px] sm:text-xs font-bold hidden sm:block truncate">{match.team1?.name || '?'}</span>
                                            <div className="size-8 sm:size-10 shrink-0 rounded-full bg-slate-800 flex items-center justify-center border border-primary/20 p-0.5">
                                                {match.team1?.iso && match.team1.iso !== 'xx' ? (
                                                    <img src={`https://hatscripts.github.io/circle-flags/flags/${match.team1.iso}.svg`} className="w-full h-full object-cover rounded-full" alt={match.team1.name} />
                                                ) : (
                                                    <span className="text-base sm:text-lg">{match.team1?.flag || '🏳️'}</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                                            <input type="number" min="0" placeholder="-" disabled={!editable}
                                                value={knockoutScores[stageKey]?.home ?? ''}
                                                onChange={e => handleKnockoutScore(i, 'home', e.target.value)}
                                                className="w-8 h-8 sm:w-10 sm:h-10 bg-background-dark border border-primary/30 rounded-lg text-center text-sm sm:text-base font-black text-primary disabled:opacity-50 disabled:bg-black/50 outline-none" />
                                            <span className="text-slate-500 text-[10px] font-bold">VS</span>
                                            <input type="number" min="0" placeholder="-" disabled={!editable}
                                                value={knockoutScores[stageKey]?.away ?? ''}
                                                onChange={e => handleKnockoutScore(i, 'away', e.target.value)}
                                                className="w-8 h-8 sm:w-10 sm:h-10 bg-background-dark border border-primary/30 rounded-lg text-center text-sm sm:text-base font-black text-primary disabled:opacity-50 disabled:bg-black/50 outline-none" />
                                        </div>
                                        <div className="flex-1 flex items-center justify-start gap-1.5 sm:gap-2 min-w-0">
                                            <div className="size-8 sm:size-10 shrink-0 rounded-full bg-slate-800 flex items-center justify-center border border-primary/20 p-0.5">
                                                {match.team2?.iso && match.team2.iso !== 'xx' ? (
                                                    <img src={`https://hatscripts.github.io/circle-flags/flags/${match.team2.iso}.svg`} className="w-full h-full object-cover rounded-full" alt={match.team2.name} />
                                                ) : (
                                                    <span className="text-base sm:text-lg">{match.team2?.flag || '🏳️'}</span>
                                                )}
                                            </div>
                                            <span className="text-[10px] sm:text-xs font-bold hidden sm:block truncate">{match.team2?.name || '?'}</span>
                                        </div>
                                    </div>
                                    <button onClick={() => handleRandomizeKnockoutMatch(i)} className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-primary transition-colors p-1" title="Resultado Aleatorio">
                                        <span className="material-symbols-outlined text-[16px] sm:text-lg">casino</span>
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    <button
                        onClick={advanceKnockout}
                        className="w-full py-4 rounded-xl bg-primary text-background-dark font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer text-sm sm:text-base mt-4">
                        Avanzar a {STAGES[STAGES.findIndex(s => s.key === stage) + 1]?.label || 'la siguiente ronda'} →
                    </button>
                </div>
            )}

            {/* CHAMPION */}
            {stage === 'champion' && champion && (
                <div className="text-center py-16 md:py-20 animate-fade-in-up">
                    <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-6 flex items-center justify-center rounded-full bg-primary/20 border-4 border-primary p-2 shadow-2xl shadow-primary/30">
                        {champion.iso && champion.iso !== 'xx' ? (
                            <img src={`https://hatscripts.github.io/circle-flags/flags/${champion.iso}.svg`} className="w-full h-full object-cover rounded-full" alt={champion.name} />
                        ) : (
                            <span className="text-6xl sm:text-7xl block">{champion.flag}</span>
                        )}
                    </div>
                    <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-primary uppercase mb-4">¡{champion.name}!</h2>
                    <p className="text-xl sm:text-2xl text-slate-300 mb-10">Campeón del Mundo 2026 🏆</p>
                    <button onClick={resetAll} className="px-10 py-4 bg-primary text-background-dark font-black rounded-xl text-base sm:text-lg uppercase hover:scale-105 transition-transform cursor-pointer shadow-lg shadow-primary/20">
                        Simular de Nuevo
                    </button>
                </div>
            )}
        </div>
    );
}
