import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center gap-10">
            {/* Hero board decoration */}
            <div className="grid grid-cols-3 gap-3 opacity-20 absolute pointer-events-none select-none" style={{ fontSize: '4rem', lineHeight: 1 }}>
                {['X','','O','','X','','O','','X'].map((v, i) => (
                    <div key={i} className={v === 'X' ? 'cell-x' : v === 'O' ? 'cell-o' : ''}>{v}</div>
                ))}
            </div>

            <div className="relative z-10 flex flex-col items-center gap-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass text-indigo-300 border-indigo-500/30">
                    Multiplayer • Real-time
                </div>

                <h1 className="text-6xl font-black tracking-tight">
                    <span className="text-white">Tic</span>
                    <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Tac</span>
                    <span className="text-white">Toe</span>
                </h1>

                <p className="text-slate-400 text-lg max-w-sm">
                    Challenge a friend in real-time. Start a game and share the ID, or jump into a random match.
                </p>

                <div className="flex items-center gap-4 mt-2">
                    <Link to="/start" className="btn-primary text-base">
                        Start Game
                    </Link>
                    <Link to="/join" className="btn-secondary text-base">
                        Join Game
                    </Link>
                </div>
            </div>

            {/* Stats row */}
            <div className="relative z-10 grid grid-cols-3 gap-6 glass px-10 py-6 w-full max-w-md">
                {[
                    { label: 'Players', value: '2' },
                    { label: 'Real-time', value: 'WS' },
                    { label: 'Rounds', value: '∞' },
                ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col items-center gap-1">
                        <span className="text-2xl font-black text-indigo-300">{value}</span>
                        <span className="text-xs text-slate-500 uppercase tracking-widest">{label}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}