import React, { useMemo } from 'react'

export default function GameBoard({ game, onPlay, player }) {
    if (!game) return null

    const cellType = (cellValue) => {
        switch (cellValue) {
            case 1: return 'X'
            case 2: return 'O'
            default: return ''
        }
    }

    const currentType = useMemo(() => {
        if (!player) return null
        if (player.login === game.player1?.login) return 'X'
        if (player.login === game.player2?.login) return 'O'
        return null
    }, [player, game])

    const isGameOver = game.status === 'FINISHED' || game.status === 'DRAW'

    return (
        <div className="glass p-6 space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest">Game ID</p>
                    <p className="text-sm font-mono text-slate-300 mt-0.5">{game.gameId}</p>
                </div>
                {currentType && (
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold ${
                        currentType === 'X'
                            ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                            : 'bg-pink-500/15 text-pink-300 border border-pink-500/30'
                    }`}>
                        You are <span className="text-lg">{currentType}</span>
                    </div>
                )}
            </div>

            <div className="border-t border-white/10" />

            {/* Board */}
            <div className="grid grid-cols-3 gap-3">
                {game.board.map((row, rIdx) =>
                    row.map((cell, cIdx) => {
                        const val = cellType(cell)
                        return (
                            <button
                                key={`${rIdx}-${cIdx}`}
                                className={`board-cell ${val === 'X' ? 'cell-x' : val === 'O' ? 'cell-o' : ''}`}
                                disabled={cell !== 0 || isGameOver}
                                onClick={() => onPlay({
                                    type: currentType,
                                    coordinateX: rIdx,
                                    coordinateY: cIdx,
                                    gameId: game.gameId
                                })}
                            >
                                {val}
                            </button>
                        )
                    })
                )}
            </div>
        </div>
    )
}