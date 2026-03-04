// Complete FIFA World Cup 2026 fixture data
// Argentina is in Group J

export const GROUPS = {
    A: {
        name: "Grupo A",
        teams: [
            { name: "México", code: "MEX", iso: "mx", flag: "🇲🇽" },
            { name: "Sudáfrica", code: "RSA", iso: "za", flag: "🇿🇦" },
            { name: "Corea del Sur", code: "KOR", iso: "kr", flag: "🇰🇷" },
            { name: "Playoff UEFA D", code: "PLD", iso: "xx", flag: "🏴" }
        ],
        matches: [
            { team1: "MEX", team2: "RSA", date: "2026-06-11T21:00:00Z", city: "Ciudad de México", stadium: "Estadio Azteca" },
            { team1: "KOR", team2: "PLD", date: "2026-06-12T18:00:00Z", city: "Los Ángeles", stadium: "SoFi Stadium" },
            { team1: "MEX", team2: "KOR", date: "2026-06-17T00:00:00Z", city: "Dallas", stadium: "AT&T Stadium" },
            { team1: "RSA", team2: "PLD", date: "2026-06-17T18:00:00Z", city: "Los Ángeles", stadium: "SoFi Stadium" },
            { team1: "PLD", team2: "MEX", date: "2026-06-22T00:00:00Z", city: "Ciudad de México", stadium: "Estadio Azteca" },
            { team1: "RSA", team2: "KOR", date: "2026-06-22T18:00:00Z", city: "Dallas", stadium: "AT&T Stadium" }
        ]
    },
    B: {
        name: "Grupo B",
        teams: [
            { name: "Canadá", code: "CAN", iso: "ca", flag: "🇨🇦" },
            { name: "Playoff UEFA A", code: "PLA", iso: "xx", flag: "🏴" },
            { name: "Qatar", code: "QAT", iso: "qa", flag: "🇶🇦" },
            { name: "Suiza", code: "SUI", iso: "ch", flag: "🇨🇭" }
        ],
        matches: [
            { team1: "CAN", team2: "PLA", date: "2026-06-12T00:00:00Z", city: "Toronto", stadium: "BMO Field" },
            { team1: "QAT", team2: "SUI", date: "2026-06-12T21:00:00Z", city: "Vancouver", stadium: "BC Place" },
            { team1: "CAN", team2: "QAT", date: "2026-06-17T21:00:00Z", city: "Toronto", stadium: "BMO Field" },
            { team1: "PLA", team2: "SUI", date: "2026-06-18T00:00:00Z", city: "Vancouver", stadium: "BC Place" },
            { team1: "SUI", team2: "CAN", date: "2026-06-22T21:00:00Z", city: "Vancouver", stadium: "BC Place" },
            { team1: "PLA", team2: "QAT", date: "2026-06-23T00:00:00Z", city: "Toronto", stadium: "BMO Field" }
        ]
    },
    C: {
        name: "Grupo C",
        teams: [
            { name: "Brasil", code: "BRA", iso: "br", flag: "🇧🇷" },
            { name: "Marruecos", code: "MAR", iso: "ma", flag: "🇲🇦" },
            { name: "Haití", code: "HAI", iso: "ht", flag: "🇭🇹" },
            { name: "Escocia", code: "SCO", iso: "gb-sct", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿" }
        ],
        matches: [
            { team1: "BRA", team2: "MAR", date: "2026-06-13T00:00:00Z", city: "Nueva York", stadium: "MetLife Stadium" },
            { team1: "HAI", team2: "SCO", date: "2026-06-13T18:00:00Z", city: "Atlanta", stadium: "Mercedes-Benz Stadium" },
            { team1: "BRA", team2: "HAI", date: "2026-06-18T21:00:00Z", city: "Nueva York", stadium: "MetLife Stadium" },
            { team1: "MAR", team2: "SCO", date: "2026-06-18T18:00:00Z", city: "Atlanta", stadium: "Mercedes-Benz Stadium" },
            { team1: "SCO", team2: "BRA", date: "2026-06-23T21:00:00Z", city: "Nueva York", stadium: "MetLife Stadium" },
            { team1: "MAR", team2: "HAI", date: "2026-06-24T00:00:00Z", city: "Atlanta", stadium: "Mercedes-Benz Stadium" }
        ]
    },
    D: {
        name: "Grupo D",
        teams: [
            { name: "Estados Unidos", code: "USA", iso: "us", flag: "🇺🇸" },
            { name: "Paraguay", code: "PAR", iso: "py", flag: "🇵🇾" },
            { name: "Australia", code: "AUS", iso: "au", flag: "🇦🇺" },
            { name: "Playoff UEFA C", code: "PLC", iso: "xx", flag: "🏴" }
        ],
        matches: [
            { team1: "USA", team2: "PAR", date: "2026-06-12T18:00:00Z", city: "Seattle", stadium: "Lumen Field" },
            { team1: "AUS", team2: "PLC", date: "2026-06-13T00:00:00Z", city: "Houston", stadium: "NRG Stadium" },
            { team1: "USA", team2: "AUS", date: "2026-06-18T00:00:00Z", city: "Filadelfia", stadium: "Lincoln Financial Field" },
            { team1: "PAR", team2: "PLC", date: "2026-06-18T18:00:00Z", city: "Houston", stadium: "NRG Stadium" },
            { team1: "PLC", team2: "USA", date: "2026-06-23T00:00:00Z", city: "Kansas City", stadium: "Arrowhead Stadium" },
            { team1: "PAR", team2: "AUS", date: "2026-06-23T18:00:00Z", city: "Houston", stadium: "NRG Stadium" }
        ]
    },
    E: {
        name: "Grupo E",
        teams: [
            { name: "Alemania", code: "GER", iso: "de", flag: "🇩🇪" },
            { name: "Curazao", code: "CUR", iso: "cw", flag: "🇨🇼" },
            { name: "Costa de Marfil", code: "CIV", iso: "ci", flag: "🇨🇮" },
            { name: "Ecuador", code: "ECU", iso: "ec", flag: "🇪🇨" }
        ],
        matches: [
            { team1: "GER", team2: "CUR", date: "2026-06-13T21:00:00Z", city: "San Francisco", stadium: "Levi's Stadium" },
            { team1: "CIV", team2: "ECU", date: "2026-06-14T00:00:00Z", city: "Miami", stadium: "Hard Rock Stadium" },
            { team1: "GER", team2: "CIV", date: "2026-06-19T00:00:00Z", city: "San Francisco", stadium: "Levi's Stadium" },
            { team1: "CUR", team2: "ECU", date: "2026-06-19T18:00:00Z", city: "Miami", stadium: "Hard Rock Stadium" },
            { team1: "ECU", team2: "GER", date: "2026-06-24T00:00:00Z", city: "San Francisco", stadium: "Levi's Stadium" },
            { team1: "CUR", team2: "CIV", date: "2026-06-24T18:00:00Z", city: "Miami", stadium: "Hard Rock Stadium" }
        ]
    },
    F: {
        name: "Grupo F",
        teams: [
            { name: "Países Bajos", code: "NED", iso: "nl", flag: "🇳🇱" },
            { name: "Japón", code: "JPN", iso: "jp", flag: "🇯🇵" },
            { name: "Playoff UEFA B", code: "PLB", iso: "xx", flag: "🏴" },
            { name: "Túnez", code: "TUN", iso: "tn", flag: "🇹🇳" }
        ],
        matches: [
            { team1: "NED", team2: "JPN", date: "2026-06-14T18:00:00Z", city: "Boston", stadium: "Gillette Stadium" },
            { team1: "PLB", team2: "TUN", date: "2026-06-14T21:00:00Z", city: "Kansas City", stadium: "Arrowhead Stadium" },
            { team1: "NED", team2: "PLB", date: "2026-06-19T21:00:00Z", city: "Boston", stadium: "Gillette Stadium" },
            { team1: "JPN", team2: "TUN", date: "2026-06-20T00:00:00Z", city: "Kansas City", stadium: "Arrowhead Stadium" },
            { team1: "TUN", team2: "NED", date: "2026-06-24T21:00:00Z", city: "Boston", stadium: "Gillette Stadium" },
            { team1: "JPN", team2: "PLB", date: "2026-06-25T00:00:00Z", city: "Kansas City", stadium: "Arrowhead Stadium" }
        ]
    },
    G: {
        name: "Grupo G",
        teams: [
            { name: "Bélgica", code: "BEL", iso: "be", flag: "🇧🇪" },
            { name: "Egipto", code: "EGY", iso: "eg", flag: "🇪🇬" },
            { name: "Irán", code: "IRN", iso: "ir", flag: "🇮🇷" },
            { name: "Nueva Zelanda", code: "NZL", iso: "nz", flag: "🇳🇿" }
        ],
        matches: [
            { team1: "BEL", team2: "EGY", date: "2026-06-15T00:00:00Z", city: "Monterrey", stadium: "Estadio BBVA" },
            { team1: "IRN", team2: "NZL", date: "2026-06-15T18:00:00Z", city: "Seattle", stadium: "Lumen Field" },
            { team1: "BEL", team2: "IRN", date: "2026-06-20T18:00:00Z", city: "Monterrey", stadium: "Estadio BBVA" },
            { team1: "EGY", team2: "NZL", date: "2026-06-20T21:00:00Z", city: "Seattle", stadium: "Lumen Field" },
            { team1: "NZL", team2: "BEL", date: "2026-06-25T18:00:00Z", city: "Monterrey", stadium: "Estadio BBVA" },
            { team1: "EGY", team2: "IRN", date: "2026-06-25T21:00:00Z", city: "Seattle", stadium: "Lumen Field" }
        ]
    },
    H: {
        name: "Grupo H",
        teams: [
            { name: "España", code: "ESP", iso: "es", flag: "🇪🇸" },
            { name: "Cabo Verde", code: "CPV", iso: "cv", flag: "🇨🇻" },
            { name: "Arabia Saudita", code: "KSA", iso: "sa", flag: "🇸🇦" },
            { name: "Uruguay", code: "URU", iso: "uy", flag: "🇺🇾" }
        ],
        matches: [
            { team1: "ESP", team2: "CPV", date: "2026-06-15T21:00:00Z", city: "Atlanta", stadium: "Mercedes-Benz Stadium" },
            { team1: "KSA", team2: "URU", date: "2026-06-16T00:00:00Z", city: "Guadalajara", stadium: "Estadio Akron" },
            { team1: "ESP", team2: "KSA", date: "2026-06-21T00:00:00Z", city: "Atlanta", stadium: "Mercedes-Benz Stadium" },
            { team1: "CPV", team2: "URU", date: "2026-06-21T18:00:00Z", city: "Guadalajara", stadium: "Estadio Akron" },
            { team1: "URU", team2: "ESP", date: "2026-06-26T00:00:00Z", city: "Atlanta", stadium: "Mercedes-Benz Stadium" },
            { team1: "CPV", team2: "KSA", date: "2026-06-26T18:00:00Z", city: "Guadalajara", stadium: "Estadio Akron" }
        ]
    },
    I: {
        name: "Grupo I",
        teams: [
            { name: "Francia", code: "FRA", iso: "fr", flag: "🇫🇷" },
            { name: "Senegal", code: "SEN", iso: "sn", flag: "🇸🇳" },
            { name: "Playoff Interconf. 2", code: "PIC2", iso: "xx", flag: "🏴" },
            { name: "Noruega", code: "NOR", iso: "no", flag: "🇳🇴" }
        ],
        matches: [
            { team1: "FRA", team2: "SEN", date: "2026-06-16T18:00:00Z", city: "Filadelfia", stadium: "Lincoln Financial Field" },
            { team1: "PIC2", team2: "NOR", date: "2026-06-16T21:00:00Z", city: "Dallas", stadium: "AT&T Stadium" },
            { team1: "FRA", team2: "PIC2", date: "2026-06-21T21:00:00Z", city: "Filadelfia", stadium: "Lincoln Financial Field" },
            { team1: "SEN", team2: "NOR", date: "2026-06-22T00:00:00Z", city: "Dallas", stadium: "AT&T Stadium" },
            { team1: "NOR", team2: "FRA", date: "2026-06-26T21:00:00Z", city: "Filadelfia", stadium: "Lincoln Financial Field" },
            { team1: "SEN", team2: "PIC2", date: "2026-06-27T00:00:00Z", city: "Dallas", stadium: "AT&T Stadium" }
        ]
    },
    J: {
        name: "Grupo J",
        teams: [
            { name: "Argentina", code: "ARG", iso: "ar", flag: "🇦🇷" },
            { name: "Argelia", code: "ALG", iso: "dz", flag: "🇩🇿" },
            { name: "Austria", code: "AUT", iso: "at", flag: "🇦🇹" },
            { name: "Jordania", code: "JOR", iso: "jo", flag: "🇯🇴" }
        ],
        matches: [
            { team1: "ARG", team2: "ALG", date: "2026-06-16T22:00:00Z", city: "Kansas City", stadium: "Arrowhead Stadium" },
            { team1: "AUT", team2: "JOR", date: "2026-06-17T01:00:00Z", city: "Houston", stadium: "NRG Stadium" },
            { team1: "ARG", team2: "AUT", date: "2026-06-22T17:00:00Z", city: "Dallas", stadium: "AT&T Stadium" },
            { team1: "ALG", team2: "JOR", date: "2026-06-22T20:00:00Z", city: "Houston", stadium: "NRG Stadium" },
            { team1: "JOR", team2: "ARG", date: "2026-06-28T02:00:00Z", city: "Dallas", stadium: "AT&T Stadium" },
            { team1: "ALG", team2: "AUT", date: "2026-06-27T23:00:00Z", city: "Kansas City", stadium: "Arrowhead Stadium" }
        ]
    },
    K: {
        name: "Grupo K",
        teams: [
            { name: "Portugal", code: "POR", iso: "pt", flag: "🇵🇹" },
            { name: "Playoff Interconf. 1", code: "PIC1", iso: "xx", flag: "🏴" },
            { name: "Uzbekistán", code: "UZB", iso: "uz", flag: "🇺🇿" },
            { name: "Colombia", code: "COL", iso: "co", flag: "🇨🇴" }
        ],
        matches: [
            { team1: "POR", team2: "PIC1", date: "2026-06-17T00:00:00Z", city: "Miami", stadium: "Hard Rock Stadium" },
            { team1: "UZB", team2: "COL", date: "2026-06-17T18:00:00Z", city: "San Francisco", stadium: "Levi's Stadium" },
            { team1: "POR", team2: "UZB", date: "2026-06-22T21:00:00Z", city: "Miami", stadium: "Hard Rock Stadium" },
            { team1: "PIC1", team2: "COL", date: "2026-06-23T00:00:00Z", city: "San Francisco", stadium: "Levi's Stadium" },
            { team1: "COL", team2: "POR", date: "2026-06-27T21:00:00Z", city: "Miami", stadium: "Hard Rock Stadium" },
            { team1: "PIC1", team2: "UZB", date: "2026-06-28T00:00:00Z", city: "San Francisco", stadium: "Levi's Stadium" }
        ]
    },
    L: {
        name: "Grupo L",
        teams: [
            { name: "Inglaterra", code: "ENG", iso: "gb-eng", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
            { name: "Croacia", code: "CRO", iso: "hr", flag: "🇭🇷" },
            { name: "Ghana", code: "GHA", iso: "gh", flag: "🇬🇭" },
            { name: "Panamá", code: "PAN", iso: "pa", flag: "🇵🇦" }
        ],
        matches: [
            { team1: "ENG", team2: "CRO", date: "2026-06-15T00:00:00Z", city: "Guadalajara", stadium: "Estadio Akron" },
            { team1: "GHA", team2: "PAN", date: "2026-06-15T21:00:00Z", city: "Monterrey", stadium: "Estadio BBVA" },
            { team1: "ENG", team2: "GHA", date: "2026-06-20T00:00:00Z", city: "Guadalajara", stadium: "Estadio Akron" },
            { team1: "CRO", team2: "PAN", date: "2026-06-20T21:00:00Z", city: "Monterrey", stadium: "Estadio BBVA" },
            { team1: "PAN", team2: "ENG", date: "2026-06-25T00:00:00Z", city: "Guadalajara", stadium: "Estadio Akron" },
            { team1: "CRO", team2: "GHA", date: "2026-06-25T21:00:00Z", city: "Monterrey", stadium: "Estadio BBVA" }
        ]
    }
};

// Get all Argentina matches specifically for the fixture cards
export const ARGENTINA_MATCHES = GROUPS.J.matches.filter(
    m => m.team1 === "ARG" || m.team2 === "ARG"
);

// Helper: Get team info by code from any group
export function getTeamByCode(code) {
    for (const group of Object.values(GROUPS)) {
        const team = group.teams.find(t => t.code === code);
        if (team) return team;
    }
    return { name: code, code, flag: "🏴" };
}

// Helper: Get all group matches flattened
export function getAllGroupMatches() {
    const matches = [];
    for (const [groupKey, group] of Object.entries(GROUPS)) {
        for (const match of group.matches) {
            matches.push({ ...match, group: groupKey });
        }
    }
    return matches.sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Helper: Get matches for a specific group letter
export function getMatchesByGroup(letter) {
    return GROUPS[letter]?.matches || [];
}

// Helper: Format date to Argentine time
export function formatDateART(dateStr) {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('es-AR', {
        timeZone: 'America/Argentina/Buenos_Aires',
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
}

export function formatTimeART(dateStr) {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('es-AR', {
        timeZone: 'America/Argentina/Buenos_Aires',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    }).format(date);
}

export function formatTimeLocal(dateStr, city) {
    const timezoneMap = {
        "Kansas City": "America/Chicago",
        "Dallas": "America/Chicago",
        "Houston": "America/Chicago",
        "Los Ángeles": "America/Los_Angeles",
        "San Francisco": "America/Los_Angeles",
        "Seattle": "America/Los_Angeles",
        "Vancouver": "America/Vancouver",
        "Toronto": "America/Toronto",
        "Nueva York": "America/New_York",
        "Atlanta": "America/New_York",
        "Miami": "America/New_York",
        "Filadelfia": "America/New_York",
        "Boston": "America/New_York",
        "Ciudad de México": "America/Mexico_City",
        "Guadalajara": "America/Mexico_City",
        "Monterrey": "America/Monterrey"
    };
    const tz = timezoneMap[city] || "America/New_York";
    const date = new Date(dateStr);
    const time = new Intl.DateTimeFormat('es-AR', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    }).format(date);
    const tzAbbr = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        timeZoneName: 'short'
    }).formatToParts(date).find(p => p.type === 'timeZoneName')?.value || '';
    return `${time} (${tzAbbr})`;
}

// World Cup knockout round structure
export const KNOCKOUT_TEMPLATE = {
    round32: Array(16).fill(null), // 16 matches
    round16: Array(8).fill(null),  // 8 matches
    quarters: Array(4).fill(null), // 4 matches
    semis: Array(2).fill(null),    // 2 matches
    final: null
};

export const GROUP_LETTERS = Object.keys(GROUPS);
