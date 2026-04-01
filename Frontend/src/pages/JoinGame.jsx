import React, { useContext, useState } from 'react'
import PlayerForm from '../components/PlayerForm/PlayerForm'
import { connectToGame, connectRandom } from '../api/gameApi'
import { useNavigate } from 'react-router-dom'
import { GameContext } from '../context/GameContext'

export default function JoinGame() {
    const { setGame, setPlayer } = useContext(GameContext)
    const [gameId, setGameId] = useState('')
    const navigate = useNavigate()

    const handleConnect = async (player) => {
        if (!player?.login) { alert('Player login is required'); return }
        if (!gameId) { alert('Game ID is required'); return }
        try {
            setPlayer(player)
            const payload = { player: { login: player.login }, gameId }
            const res = await connectToGame(payload)
            setPlayer(res.data.player1.login === player.login ? res.data.player1 : res.data.player2)
            setGame(res.data)
            navigate(`/play/${res.data.gameId}`)
        } catch (err) {
            console.error(err)
            alert('Failed to connect to game')
        }
    }

    const handleRandom = async (player) => {
        if (!player?.login) { alert('Player login is required'); return }
        try {
            const payload = { login: player.login }
            const res = await connectRandom(payload)
            setPlayer(res.data.player1.login === player.login ? res.data.player1 : res.data.player2)
            setGame(res.data)
            navigate(`/play/${res.data.gameId}`)
        } catch (err) {
            console.error(err)
            alert('Failed to connect to a random game')
        }
    }

    return (
        <div className="flex justify-center">
            <div className="w-full max-w-md space-y-5">

                {/* Join by ID */}
                <div className="glass p-5 sm:p-8 space-y-4 sm:space-y-5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-black text-sm">
                            #
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Join by ID</h2>
                            <p className="text-sm text-slate-400">Enter the Game ID shared by your friend</p>
                        </div>
                    </div>

                    <div className="border-t border-white/10" />

                    <div className="space-y-3">
                        <label className="text-sm font-medium text-slate-300">Game ID</label>
                        <input
                            type="text"
                            value={gameId}
                            onChange={(e) => setGameId(e.target.value)}
                            className="input-field"
                            placeholder="e.g. abc-123"
                        />
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-medium text-slate-300">Your Username</label>
                        <PlayerForm onSubmit={handleConnect} submitLabel="Join Game" />
                    </div>
                </div>

                {/* Join random */}
                <div className="glass p-5 sm:p-8 space-y-4 sm:space-y-5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white font-black text-sm">
                            ?
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Join Random</h2>
                            <p className="text-sm text-slate-400">Match with any available opponent</p>
                        </div>
                    </div>

                    <div className="border-t border-white/10" />

                    <div className="space-y-3">
                        <label className="text-sm font-medium text-slate-300">Your Username</label>
                        <PlayerForm onSubmit={handleRandom} submitLabel="Find Match" variant="secondary" />
                    </div>
                </div>
            </div>
        </div>
    )
}