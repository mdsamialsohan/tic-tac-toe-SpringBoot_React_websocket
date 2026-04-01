import React, { createContext, useState } from 'react'


export const GameContext = createContext()


export function GameProvider({ children }) {
    const [game, setGame] = useState(null)
    const [player, setPlayer] = useState(null)


    return (
        <GameContext.Provider value={{ game, setGame, player, setPlayer }}>
            {children}
        </GameContext.Provider>
    )
}