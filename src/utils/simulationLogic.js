import { GROUPS } from '../data/fixture';

export function isTeamInMatch(match, teamCode) {
    return match.team1 === teamCode || match.team2 === teamCode;
}

export function isPot1VsPot2(groupKey, match) {
    const group = GROUPS[groupKey];
    if (!group || group.teams.length < 2) return false;
    const t1 = group.teams[0].code;
    const t2 = group.teams[1].code;
    return (match.team1 === t1 && match.team2 === t2) || (match.team1 === t2 && match.team2 === t1);
}

export function canEditGroupMatch(mode, groupKey, match) {
    if (mode === 'enfermo') return true;
    if (mode === 'hincha') return isTeamInMatch(match, 'ARG');
    if (mode === 'fanatico') return groupKey === 'J' || isPot1VsPot2(groupKey, match);
    return true;
}

export function canEditKnockoutMatch(mode, match) {
    if (mode === 'enfermo' || mode === 'fanatico') return true;
    if (mode === 'hincha') return isTeamInMatch(match, 'ARG');
    return true;
}

export function getRandomScore(team1PotIdx, team2PotIdx, isKnockout = false) {
    let s1 = Math.floor(Math.random() * 3);
    let s2 = Math.floor(Math.random() * 3);

    const diff = team2PotIdx - team1PotIdx;
    if (diff > 0) {
        if (Math.random() < 0.3 * diff) s1 += 1;
        if (Math.random() < 0.2 * diff && s2 > 0) s2 -= 1;
    } else if (diff < 0) {
        if (Math.random() < 0.3 * Math.abs(diff)) s2 += 1;
        if (Math.random() < 0.2 * Math.abs(diff) && s1 > 0) s1 -= 1;
    }

    if (Math.random() < 0.1) s1 += Math.floor(Math.random() * 2) + 1;
    if (Math.random() < 0.1) s2 += Math.floor(Math.random() * 2) + 1;

    if (isKnockout && s1 === s2) {
        if (Math.random() < 0.5) s1 += 1;
        else s2 += 1;
    }

    return { home: s1, away: s2 };
}

export function getTeamPotIndex(groupKey, teamCode) {
    const group = GROUPS[groupKey];
    if (!group) return 1;
    const i = group.teams.findIndex(t => t.code === teamCode);
    return i !== -1 ? i : 1;
}
