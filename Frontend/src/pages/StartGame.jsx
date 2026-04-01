import React, { useContext } from 'react'
import PlayerForm from '../components/PlayerForm/PlayerForm'
import { startGame } from '../api/gameApi'
import { useNavigate } from 'react-router-dom'
import { GameContext } from '../context/GameContext'

export default function StartGame() {
    const { setGame, setPlayer } = useContext(GameContext)
    const navigate = useNavigate()

    const handleStart = async (player) => {
        try {
            setPlayer(player)
            const res = await startGame(player)
            setGame(res.data)
            navigate(`/play/${res.data.gameId}`)
        } catch (err) {
            console.error(err)
            alert('Failed to start game')
        }
    }

    return (
        <div className="flex justify-center">
            <div className="glass p-5 sm:p-8 w-full max-w-md space-y-5 sm:space-y-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black">
                        +
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">Start a Game</h2>
                        <p className="text-sm text-slate-400">You'll play as X and get a Game ID to share</p>
                    </div>
                </div>

                <div className="border-t border-white/10" />

                <div className="space-y-3">
                    <label className="text-sm font-medium text-slate-300">Your Username</label>
                    <PlayerForm onSubmit={handleStart} submitLabel="Start Game" />
                </div>

                <p className="text-xs text-slate-500 text-center">
                    A unique game ID will be generated — share it with your opponent.
                </p>
            </div>
        </div>
    )
}