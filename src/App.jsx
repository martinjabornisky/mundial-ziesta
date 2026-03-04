import { useState } from 'react'
import Countdown from './components/Countdown'
import FixtureCards from './components/FixtureCards'
import Chatbot from './components/Chatbot'
import TarotSimulator from './components/TarotSimulator'

const VIEWS = { INICIO: 'inicio', FIXTURE: 'fixture', TAROT: 'tarot' };

function Navbar({ activeView, setActiveView }) {
  const tabs = [
    { key: VIEWS.INICIO, label: 'Inicio', icon: 'home' },
    { key: VIEWS.FIXTURE, label: 'Fixture', icon: 'calendar_month' },
    { key: VIEWS.TAROT, label: 'Simulador', icon: 'trophy' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background-dark/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => setActiveView(VIEWS.INICIO)}
            className="flex items-center cursor-pointer"
          >
            <img
              src="/images/ziesta-logo.svg"
              alt="Ziesta TV"
              className="h-7 md:h-9 text-white"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveView(tab.key)}
                className={`text-sm font-bold uppercase tracking-widest transition-colors cursor-pointer pb-1 ${activeView === tab.key
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-slate-400 hover:text-white'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.youtube.com/@ZiestaTV"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wide hover:bg-red-500 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">play_arrow</span>
              YouTube
            </a>
            <button
              onClick={() => document.getElementById('chatbot-toggle')?.click()}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-background-dark shadow-lg shadow-primary/20 cursor-pointer"
            >
              <span className="material-symbols-outlined">forum</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden flex border-t border-white/5">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveView(tab.key)}
            className={`flex-1 flex flex-col items-center gap-1 py-2.5 text-[10px] font-bold uppercase cursor-pointer ${activeView === tab.key ? 'text-primary' : 'text-slate-500'
              }`}
          >
            <span className="material-symbols-outlined text-lg">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="py-10 md:py-14 px-6 border-t border-white/5 text-center mt-auto">
      <div className="flex flex-col items-center gap-5">
        <img
          src="/images/ziesta-logo.svg"
          alt="Ziesta TV"
          className="h-6 opacity-40"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
        <p className="text-slate-500 text-xs md:text-sm">© 2026 Ziesta TV. Cobertura Mundial 2026.</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [activeView, setActiveView] = useState(VIEWS.INICIO);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 flex flex-col">
        <div className={`view-container ${activeView === VIEWS.INICIO ? '' : 'hidden'}`}>
          <Countdown />
        </div>
        <div className={`view-container ${activeView === VIEWS.FIXTURE ? '' : 'hidden'}`}>
          <FixtureCards />
        </div>
        <div className={`view-container ${activeView === VIEWS.TAROT ? '' : 'hidden'}`}>
          <TarotSimulator />
        </div>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
