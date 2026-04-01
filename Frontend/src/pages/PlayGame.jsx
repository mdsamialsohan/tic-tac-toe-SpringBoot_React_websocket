import React, { useContext, useEffect, useState, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { GameContext } from '../context/GameContext'
import { connectGameSocket, disconnectSocket } from '../websocket/gameSocket'
import GameBoard from '../components/GameBoard/GameBoard'
import GameStatus from '../components/GameStatus/GameStatus'
import { gamePlay, restartGame } from '../api/gameApi'

export default function PlayGame() {
    const { gameId } = useParams()
    const { game, setGame, player } = useContext(GameContext)
    const [connected, setConnected] = useState(false)
    const [restarting, setRestarting] = useState(false)
    const [toast, setToast] = useState(null) // { message, type }

    useEffect(() => {
        if (!gameId) return
        connectGameSocket(
            gameId,
            (updatedGame) => setGame(updatedGame),
            (err) => console.error('WS err', err)
        )
        setConnected(true)
        return () => disconnectSocket()
    }, [gameId])

    // Auto-dismiss toast after 3 s
    useEffect(() => {
        if (!toast) return
        const timer = setTimeout(() => setToast(null), 3000)
        return () => clearTimeout(timer)
    }, [toast])

    const showError = useCallback((message) => {
        setToast({ message, type: 'error' })
    }, [])

    const handlePlay = async (payload) => {
        try {
            const body = {
                type: payload.type,
                coordinateX: payload.coordinateX,
                coordinateY: payload.coordinateY,
                gameId: payload.gameId
            }
            await gamePlay(body)
        } catch (err) {
            console.error(err)
            const msg = err?.response?.data?.error || 'Failed to send move'
            showError(msg)
        }
    }

    const handleRestart = async () => {
        setRestarting(true)
        try {
            const res = await restartGame(gameId)
            setGame(res.data)
        } catch (err) {
            if (err?.response?.status !== 409) {
                console.error(err)
                const msg = err?.response?.data?.error || 'Failed to restart game'
                showError(msg)
            }
        } finally {
            setRestarting(false)
        }
    }

    const isGameOver = game?.status === 'FINISHED' || game?.status === 'DRAW'

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
            {/* Toast notification */}
            {toast && (
                <div
                    className="fixed bottom-6 left-1/2 z-50"
                    style={{ transform: 'translateX(-50%)', minWidth: '260px', maxWidth: '90vw' }}
                >
                    <div
                        className="flex items-start gap-3 px-4 py-3 rounded-xl shadow-2xl"
                        style={{
                            background: 'rgba(15, 12, 41, 0.92)',
                            border: '1px solid rgba(239,68,68,0.45)',
                            backdropFilter: 'blur(16px)',
                            boxShadow: '0 0 30px rgba(239,68,68,0.2)',
                        }}
                    >
                        {/* Icon */}
                        <div
                            className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                            style={{ background: 'rgba(239,68,68,0.2)', color: '#f87171', border: '1px solid rgba(239,68,68,0.4)' }}
                        >
                            !
                        </div>

                        {/* Message */}
                        <p className="text-sm text-slate-200 leading-snug flex-1">{toast.message}</p>

                        {/* Dismiss */}
                        <button
                            className="shrink-0 text-slate-500 hover:text-slate-300 transition-colors text-lg leading-none"
                            onClick={() => setToast(null)}
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}

            {/* Side panel — appears above board on mobile, right column on desktop */}
            <div className="flex flex-col gap-3 sm:gap-4 lg:order-last lg:col-span-1">
                <GameStatus game={game} />

                {/* Restart button — only shown when game is over */}
                {isGameOver && (
                    <button
                        className="btn-primary w-full"
                        onClick={handleRestart}
                        disabled={restarting}
                    >
                        {restarting ? 'Restarting...' : 'Play Again'}
                    </button>
                )}

                {/* Connection indicator */}
                <div className="glass p-3 sm:p-4 flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${connected ? 'bg-green-400 pulse-dot' : 'bg-red-400'}`} />
                    <span className="text-sm text-slate-400">
                        WebSocket <span className={connected ? 'text-green-300' : 'text-red-300'}>{connected ? 'connected' : 'disconnected'}</span>
                    </span>
                </div>

                {/* Back link */}
                <Link to="/" className="text-center text-sm text-slate-500 hover:text-slate-300 transition-colors py-2">
                    ← Back to Home
                </Link>
            </div>

            {/* Board — takes 2 columns on desktop, full width on mobile */}
            <div className="lg:col-span-2">
                <GameBoard game={game} player={player} onPlay={handlePlay} />
            </div>
        </div>
    )
}