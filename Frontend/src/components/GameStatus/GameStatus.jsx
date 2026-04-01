import React, { useState } from 'react'

const statusConfig = {
    NEW: { label: 'Waiting for opponent', color: 'text-yellow-300', dot: 'bg-yellow-400' },
    IN_PROGRESS: { label: 'In Progress', color: 'text-green-300', dot: 'bg-green-400' },
    FINISHED: { label: 'Game Over', color: 'text-red-300', dot: 'bg-red-400' },
    DRAW: { label: 'Draw!', color: 'text-slate-300', dot: 'bg-slate-400' },
}

export default function GameStatus({ game }) {
    // roundKey increments each time a round ends.
    // We track which roundKey the user last dismissed the popup for.
    const [dismissedRoundKey, setDismissedRoundKey] = useState(-1)

    if (!game) return (
        <div className="glass p-5 text-center text-slate-500">No game connected</div>
    )

    const p1Wins = game.player1Wins ?? 0
    const p2Wins = game.player2Wins ?? 0
    const draws  = game.drawCount ?? 0

    const roundKey = p1Wins + p2Wins + draws
    const isGameEnd = !!(game.winner || game.status === 'DRAW')
    const showPopup = isGameEnd && roundKey !== dismissedRoundKey

    const config = statusConfig[game.status] || { label: game.status || 'Loading...', color: 'text-slate-300', dot: 'bg-slate-400' }

    return (
        <>
            {/* Winner / Draw popup */}
            {showPopup && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center"
                    style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
                    onClick={() => setDismissedRoundKey(roundKey)}
                >
                    <div
                        className="glass p-10 text-center space-y-4 max-w-sm w-full mx-4"
                        style={{ border: '1px solid rgba(99,102,241,0.4)', boxShadow: '0 0 60px rgba(99,102,241,0.3)' }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {game.winner ? (
                            <>
                                <div className="text-5xl">🏆</div>
                                <div>
                                    <p className="text-3xl font-black text-white">Win!</p>
                                    <p className="text-slate-400 mt-1">Congratulations</p>
                                </div>
                                <p className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                    {game.winner}
                                </p>
                            </>
                        ) : (
                            <>
                                <div className="text-5xl">🤝</div>
                                <div>
                                    <p className="text-3xl font-black text-white">Draw!</p>
                                    <p className="text-slate-400 mt-1">Nobody wins this round</p>
                                </div>
                            </>
                        )}
                        <button
                            className="btn-primary w-full mt-2"
                            onClick={() => setDismissedRoundKey(roundKey)}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            <div className="glass p-5 space-y-4">
                <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400">Game Status</h2>

                <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${config.dot} pulse-dot`} />
                    <span className={`font-semibold ${config.color}`}>{config.label}</span>
                </div>

                {/* Current turn indicator */}
                {game.status === 'IN_PROGRESS' && game.currentTurn && (
                    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold ${
                        game.currentTurn === 'X'
                            ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                            : 'bg-pink-500/15 text-pink-300 border border-pink-500/30'
                    }`}>
                        <span className="text-base font-black">{game.currentTurn}</span>
                        <span>'s turn</span>
                    </div>
                )}

                <div className="border-t border-white/10" />

                {/* Players */}
                <div className="space-y-3">
                    <PlayerRow symbol="X" login={game.player1?.login} color="cyan" />
                    <PlayerRow symbol="O" login={game.player2?.login} color="pink" />
                </div>

                {/* Scoreboard */}
                <div className="border-t border-white/10" />
                <div>
                    <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">Score</p>
                    <div className="grid grid-cols-3 gap-2 text-center">
                        <ScoreBox label={game.player1?.login || 'X'} value={p1Wins} color="cyan" />
                        <ScoreBox label="Draw" value={draws} color="slate" />
                        <ScoreBox label={game.player2?.login || 'O'} value={p2Wins} color="pink" />
                    </div>
                </div>

                {game.winner && (
                    <div
                        className="mt-2 rounded-xl p-4 text-center cursor-pointer"
                        style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.15))', border: '1px solid rgba(99,102,241,0.3)' }}
                        onClick={() => setDismissedRoundKey(-1)}
                    >
                        <p className="text-xs text-slate-400 uppercase tracking-widest">Winner</p>
                        <p className="text-xl font-black text-white mt-1">{game.winner}</p>
                    </div>
                )}

                {game.status === 'DRAW' && (
                    <div className="rounded-xl bg-white/5 border border-white/15 p-4 text-center">
                        <p className="text-lg font-bold text-slate-300">It's a Draw!</p>
                    </div>
                )}
            </div>
        </>
    )
}

function PlayerRow({ symbol, login, color }) {
    const colorMap = {
        cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
        pink: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    }
    return (
        <div className="flex items-center gap-3">
            <span className={`w-8 h-8 rounded-lg border flex items-center justify-center text-sm font-black ${colorMap[color]}`}>
                {symbol}
            </span>
            <span className={login ? 'text-white font-medium' : 'text-slate-500 italic'}>
                {login || 'Waiting...'}
            </span>
        </div>
    )
}

function ScoreBox({ label, value, color }) {
    const colorMap = {
        cyan: 'text-cyan-300',
        pink: 'text-pink-300',
        slate: 'text-slate-300',
    }
    return (
        <div className="rounded-lg bg-white/5 border border-white/10 p-2">
            <p className={`text-lg font-black ${colorMap[color]}`}>{value ?? 0}</p>
            <p className="text-xs text-slate-500 truncate">{label}</p>
        </div>
    )
}