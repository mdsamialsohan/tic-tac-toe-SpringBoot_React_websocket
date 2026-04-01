import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import StartGame from './pages/StartGame'
import JoinGame from './pages/JoinGame'
import PlayGame from './pages/PlayGame'

function NavLink({ to, children }) {
    const location = useLocation()
    const active = location.pathname === to
    return (
        <Link
            to={to}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                active
                    ? 'bg-indigo-500/30 text-indigo-300 border border-indigo-500/40'
                    : 'text-slate-400 hover:text-white hover:bg-white/10'
            }`}
        >
            {children}
        </Link>
    )
}

export default function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <nav className="glass border-b border-white/10 sticky top-0 z-50" style={{ borderRadius: 0 }}>
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-sm shrink-0">
                            X
                        </div>
                        <span className="font-bold text-white text-base sm:text-lg tracking-tight">TicTacToe</span>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2">
                        <NavLink to="/">Home</NavLink>
                        <NavLink to="/start">Start</NavLink>
                        <NavLink to="/join">Join</NavLink>
                    </div>
                </div>
            </nav>

            <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-10">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/start" element={<StartGame />} />
                    <Route path="/join" element={<JoinGame />} />
                    <Route path="/play/:gameId" element={<PlayGame />} />
                </Routes>
            </main>
        </div>
    )
}