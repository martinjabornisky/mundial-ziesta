import { useState, useEffect, useMemo } from 'react';
import { ARGENTINA_MATCHES, getTeamByCode } from '../data/fixture';

export function useCountdown() {
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    const nextMatch = useMemo(() => {
        // Find the next Argentina match that hasn't happened yet
        const upcoming = ARGENTINA_MATCHES
            .map(match => ({ ...match, dateObj: new Date(match.date) }))
            .filter(match => match.dateObj > now)
            .sort((a, b) => a.dateObj - b.dateObj);

        return upcoming[0] || null;
    }, [now]);

    const countdown = useMemo(() => {
        if (!nextMatch) {
            return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }

        const diff = nextMatch.dateObj - now;
        if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        return { days, hours, minutes, seconds };
    }, [now, nextMatch]);

    // Determine the opponent
    const opponent = useMemo(() => {
        if (!nextMatch) return null;
        const opponentCode = nextMatch.team1 === "ARG" ? nextMatch.team2 : nextMatch.team1;
        return getTeamByCode(opponentCode);
    }, [nextMatch]);

    return { countdown, nextMatch, opponent };
}
