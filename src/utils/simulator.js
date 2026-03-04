import { GROUPS, getTeamByCode } from '../data/fixture';

/**
 * Calculate group standings from user-entered results
 * @param {string} groupKey - Group letter (A-L)
 * @param {Object} results - Map of matchIndex -> { score1, score2 }
 * @returns {Array} Sorted standings array
 */
export function calculateGroupStandings(groupKey, results) {
    const group = GROUPS[groupKey];
    if (!group) return [];

    // Initialize standings
    const standings = {};
    group.teams.forEach(team => {
        standings[team.code] = {
            code: team.code,
            name: team.name,
            flag: team.flag,
            played: 0,
            won: 0,
            drawn: 0,
            lost: 0,
            goalsFor: 0,
            goalsAgainst: 0,
            goalDiff: 0,
            points: 0
        };
    });

    // Process results
    group.matches.forEach((match, idx) => {
        const key = `${groupKey}-${idx}`;
        const result = results[key];
        if (!result || result.score1 === '' || result.score2 === '') return;

        const s1 = parseInt(result.score1);
        const s2 = parseInt(result.score2);
        if (isNaN(s1) || isNaN(s2)) return;

        const t1 = standings[match.team1];
        const t2 = standings[match.team2];
        if (!t1 || !t2) return;

        t1.played++;
        t2.played++;
        t1.goalsFor += s1;
        t1.goalsAgainst += s2;
        t2.goalsFor += s2;
        t2.goalsAgainst += s1;

        if (s1 > s2) {
            t1.won++;
            t1.points += 3;
            t2.lost++;
        } else if (s1 < s2) {
            t2.won++;
            t2.points += 3;
            t1.lost++;
        } else {
            t1.drawn++;
            t2.drawn++;
            t1.points += 1;
            t2.points += 1;
        }
    });

    // Calculate goal difference and sort
    Object.values(standings).forEach(s => {
        s.goalDiff = s.goalsFor - s.goalsAgainst;
    });

    return Object.values(standings).sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff;
        if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
        return a.name.localeCompare(b.name);
    });
}

/**
 * Check if all group matches have results entered
 */
export function isGroupComplete(groupKey, results) {
    const group = GROUPS[groupKey];
    if (!group) return false;
    return group.matches.every((_, idx) => {
        const key = `${groupKey}-${idx}`;
        const r = results[key];
        return r && r.score1 !== '' && r.score2 !== '' && !isNaN(parseInt(r.score1)) && !isNaN(parseInt(r.score2));
    });
}

/**
 * Get all third-placed teams across groups, pick the best 8
 */
export function getBestThirdPlaced(allStandings) {
    const thirds = [];
    for (const [groupKey, standings] of Object.entries(allStandings)) {
        if (standings.length >= 3) {
            thirds.push({ ...standings[2], group: groupKey });
        }
    }
    return thirds
        .sort((a, b) => {
            if (b.points !== a.points) return b.points - a.points;
            if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff;
            if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
            return 0;
        })
        .slice(0, 8);
}

/**
 * Generate the R32 bracket from group results
 * Simplified bracket assignment for the simulator
 */
export function generateR32Bracket(allStandings) {
    const groupKeys = Object.keys(GROUPS);
    const qualified = [];

    // Top 2 from each group
    for (const key of groupKeys) {
        const standings = allStandings[key];
        if (standings && standings.length >= 2) {
            qualified.push({ ...standings[0], position: 1, group: key });
            qualified.push({ ...standings[1], position: 2, group: key });
        }
    }

    // Best 8 third-placed
    const bestThirds = getBestThirdPlaced(allStandings);
    bestThirds.forEach(t => {
        qualified.push({ ...t, position: 3 });
    });

    // Create R32 matchups (simplified: 1st of group vs 3rd/2nd crossover)
    // We'll do a basic pairing: pair adjacent groups
    const r32 = [];
    const firsts = qualified.filter(t => t.position === 1);
    const seconds = qualified.filter(t => t.position === 2);
    const thirds = qualified.filter(t => t.position === 3);

    // Pair 1st place teams with 3rd place teams
    for (let i = 0; i < Math.min(firsts.length, 8); i++) {
        if (thirds[i]) {
            r32.push({ team1: firsts[i], team2: thirds[i] });
        }
    }

    // Pair remaining 1st with 2nd from different groups
    for (let i = 8; i < firsts.length; i++) {
        const secondIdx = firsts.length - 1 - i + 8;
        if (seconds[secondIdx]) {
            r32.push({ team1: firsts[i], team2: seconds[secondIdx] });
        }
    }

    // Pair remaining 2nds together
    const usedSeconds = new Set();
    for (let i = 0; i < seconds.length; i++) {
        if (usedSeconds.has(i)) continue;
        for (let j = i + 1; j < seconds.length; j++) {
            if (usedSeconds.has(j)) continue;
            if (r32.length >= 16) break;
            r32.push({ team1: seconds[i], team2: seconds[j] });
            usedSeconds.add(i);
            usedSeconds.add(j);
            break;
        }
    }

    return r32.slice(0, 16);
}

/**
 * Determine winner of a knockout match
 */
export function getKnockoutWinner(result) {
    if (!result || result.score1 === '' || result.score2 === '') return null;
    const s1 = parseInt(result.score1);
    const s2 = parseInt(result.score2);
    if (isNaN(s1) || isNaN(s2)) return null;
    // In knockouts, there must be a winner (user decides)
    return s1 >= s2 ? 'team1' : 'team2';
}
