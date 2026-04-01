import api from './axiosConfig'


export const startGame = (player) => api.post('/game/start', player)
export const connectToGame = (data) => api.post('/game/connect', data)
export const connectRandom = (player) => api.post('/game/connect/random', player)
export const gamePlay = (payload) => api.post('/game/gameplay', payload)
export const restartGame = (gameId) => api.post(`/game/restart/${gameId}`)