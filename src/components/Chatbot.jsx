import { useState, useRef, useEffect } from 'react';
import { GROUPS, getTeamByCode, formatDateART, formatTimeART, formatTimeLocal, getAllGroupMatches } from '../data/fixture';

// ==========================================
// CHATBOT ENGINE — Local search on fixture
// ==========================================

// Offensive words list (basic)
const OFFENSIVE_PATTERNS = /\b(bolud[oa]|pelotud[oa]|idiota|estupid[oa]|imbecil|tarad[oa]|put[oa]|mierda|cagad[oa]|carajo|concha|forro|gil|hdp|pija|mogolic[oa]|retrasad[oa]|sorr[ea]te|chupar?|cogerte|verga|culo|chúpala|pendej[oa]|cabr[oó]n|maldito|joder|cojud[oa]|huev[oó]n)\b/i;

// Football-related keywords
const FOOTBALL_KEYWORDS = /\b(mundial|fútbol|futbol|copa|partido|juega|jugar|gol|selección|seleccion|equipo|grupo|fixture|fecha|hora|horario|estadio|sede|rival|argentino|argentina|cancha|fase|eliminatoria|octav|cuart|semi|final|campeón|campeon|clasificac|torneo|fifa|2026|pelota|director|técnico|tecnico|hincha|tribun|arbitr|penal|corner|tiro|libre|tarjeta|roja|amarilla|expuls|goleador|arquero|defens|delanter|mediocampi|entrenador|dt|var)\b/i;

function findTeamMatches(query) {
    const normalizedQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    // Try to find a team name in the query
    for (const group of Object.values(GROUPS)) {
        for (const team of group.teams) {
            const normalizedTeam = team.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            if (normalizedQuery.includes(normalizedTeam) || normalizedQuery.includes(team.code.toLowerCase())) {
                // Found a team — return their matches
                const matches = group.matches.filter(m => m.team1 === team.code || m.team2 === team.code);
                return { team, matches, group };
            }
        }
    }
    return null;
}

function generateResponse(userMessage) {
    const msg = userMessage.trim();

    // 1. Check for offensive language
    if (OFFENSIVE_PATTERNS.test(msg)) {
        return "El que lo dice lo es 😤";
    }

    // 2. Check if it's football/mundial related
    if (!FOOTBALL_KEYWORDS.test(msg) && msg.length > 5) {
        return "Qué puedo saber eu de esta conversasao 🤷‍♂️";
    }

    // 3. Try to find team info
    const teamResult = findTeamMatches(msg);
    if (teamResult) {
        const { team, matches, group } = teamResult;
        let response = `${team.flag} **${team.name}** está en el **${group.name}**\n\n`;
        response += `Partidos de fase de grupos:\n`;
        matches.forEach((m, i) => {
            const t1 = getTeamByCode(m.team1);
            const t2 = getTeamByCode(m.team2);
            response += `\n⚽ ${t1.flag} ${t1.name} vs ${t2.flag} ${t2.name}`;
            response += `\n📅 ${formatDateART(m.date)}`;
            response += `\n🇦🇷 ${formatTimeART(m.date)} ART | 🏟️ ${formatTimeLocal(m.date, m.city)} Local`;
            response += `\n📍 ${m.city} — ${m.stadium}`;
            if (i < matches.length - 1) response += '\n';
        });
        return response;
    }

    // 4. Check for group queries
    const groupMatch = msg.match(/grupo\s+([a-l])/i);
    if (groupMatch) {
        const groupKey = groupMatch[1].toUpperCase();
        const group = GROUPS[groupKey];
        if (group) {
            let response = `📋 **${group.name}**\n\n`;
            group.teams.forEach(t => {
                response += `${t.flag} ${t.name}\n`;
            });
            return response;
        }
    }

    // 5. Check for "cuándo juega" / "cuando juega" without team
    if (/cu[aá]ndo\s+juega/i.test(msg) && !teamResult) {
        return "¿De qué equipo querés saber? Decime el nombre y te paso las fechas y horarios al toque ⚽";
    }

    // 6. Check for general fixture / groups query
    if (/grupos|fixture|todos los equipos/i.test(msg)) {
        let response = "🏆 **Grupos del Mundial 2026**\n\n";
        for (const [key, group] of Object.entries(GROUPS)) {
            response += `**${group.name}:** ${group.teams.map(t => `${t.flag} ${t.name}`).join(', ')}\n`;
        }
        return response;
    }

    // 7. Check for final / sede queries
    if (/final|metlife|nueva york/i.test(msg)) {
        return "🏆 La **Final** del Mundial 2026 se juega el **19 de julio** en el **MetLife Stadium**, Nueva York/Nueva Jersey 🇺🇸\n\n🇦🇷 Horario Argentina: por confirmar";
    }

    // 8. Check for "cuántos equipos" / format questions
    if (/cu[aá]ntos equipos|formato|c[oó]mo se juega/i.test(msg)) {
        return "🏟️ **Formato del Mundial 2026:**\n\n• 48 equipos en 12 grupos de 4\n• Clasifican: Top 2 + 8 mejores terceros → Ronda de 32\n• Luego: R32 → Octavos → Cuartos → Semis → Final\n• 104 partidos en total\n• Del 11 de junio al 19 de julio de 2026\n• Sedes en 🇺🇸 USA, 🇲🇽 México y 🇨🇦 Canadá";
    }

    // 9. Default football-related response
    if (FOOTBALL_KEYWORDS.test(msg)) {
        return "Hmm, no encontré info específica sobre eso 🤔. Probá preguntarme:\n\n• \"¿Cuándo juega Argentina?\"\n• \"Grupo J\"\n• \"¿Cuándo juega Brasil?\"\n• \"Grupos del mundial\"\n• \"Formato del mundial\"";
    }

    // 10. Short message catch
    return "Qué puedo saber eu de esta conversasao 🤷‍♂️";
}

// ==========================================
// CHATBOT COMPONENT
// ==========================================

function ChatMessage({ message }) {
    const isBot = message.role === 'bot';

    // Simple markdown bold rendering
    const renderText = (text) => {
        return text.split('\n').map((line, i) => {
            const boldRendered = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            return (
                <span key={i}>
                    <span dangerouslySetInnerHTML={{ __html: boldRendered }} />
                    {i < text.split('\n').length - 1 && <br />}
                </span>
            );
        });
    };

    return (
        <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} animate-slide-in-right`}>
            {isBot && (
                <div className="w-8 h-8 rounded-full bg-accent-purple/20 border border-accent-purple/30 flex items-center justify-center mr-2 shrink-0 mt-1">
                    <span className="text-sm">🔮</span>
                </div>
            )}
            <div className={isBot ? 'chat-bubble-bot' : 'chat-bubble-user'}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {renderText(message.text)}
                </p>
            </div>
        </div>
    );
}

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: 'bot',
            text: '¡Hola! Soy **El Analista de Ziesta** 🔮⚽\n\nPreguntame lo que quieras sobre el Mundial 2026: fechas, horarios, sedes, rivales de cualquier selección...\n\n¡Vamos que vamos! 🇦🇷'
        }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen]);

    const handleSend = () => {
        const text = input.trim();
        if (!text) return;

        const userMsg = { role: 'user', text };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Small delay for natural feel
        setTimeout(() => {
            const response = generateResponse(text);
            setMessages(prev => [...prev, { role: 'bot', text: response }]);
        }, 400 + Math.random() * 600);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <>
            {/* Floating button */}
            <button
                id="chatbot-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-accent-purple to-arg-celeste text-white shadow-lg shadow-accent-purple/30 flex items-center justify-center text-2xl hover:scale-110 transition-transform z-50 cursor-pointer"
                aria-label="Abrir chat"
            >
                {isOpen ? '✕' : '🔮'}
            </button>

            {/* Chat panel */}
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-[360px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[70vh] glass-card flex flex-col z-50 overflow-hidden animate-fade-in-up"
                    style={{ animationDuration: '0.3s' }}>
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-glass-border bg-surface-800/50">
                        <div className="flex items-center gap-2">
                            <span className="text-xl">🔮</span>
                            <div>
                                <h3 className="font-display font-bold text-sm text-arg-white">El Analista de Ziesta</h3>
                                <p className="text-xs text-accent-green flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-accent-green inline-block"></span>
                                    En línea
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {messages.map((msg, i) => (
                            <ChatMessage key={i} message={msg} />
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="px-4 py-3 border-t border-glass-border bg-surface-800/50">
                        <div className="flex gap-2">
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Preguntale al Analista..."
                                className="flex-1 bg-surface-700 border border-glass-border rounded-xl px-3 py-2 text-sm text-arg-white placeholder:text-surface-500 outline-none focus:border-arg-celeste/50 transition-colors"
                            />
                            <button
                                onClick={handleSend}
                                className="w-10 h-10 rounded-xl bg-arg-celeste hover:bg-arg-celeste-dark text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                                aria-label="Enviar"
                            >
                                ➤
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
