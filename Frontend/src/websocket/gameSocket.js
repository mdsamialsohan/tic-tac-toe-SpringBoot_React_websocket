import SockJS from 'sockjs-client'
import { Stomp } from 'stompjs/lib/stomp.js'

let stompClient = null

export const connectGameSocket = (gameId, onMessage, onOpen, onError) => {
    console.log("Opening Web Socket...")
    const socket = new SockJS(import.meta.env.VITE_WS_URL)
    stompClient = Stomp.over(socket)

    stompClient.connect({}, () => {
        console.log("Web Socket Connected")
        if (onOpen) onOpen()   // <-- notify React

        stompClient.subscribe(`/topic/game-progress${gameId}`, (msg) => {
            if (msg.body) onMessage(JSON.parse(msg.body))
            console.log(JSON.parse(msg.body))
        })
    }, (err) => {
        if (onError) onError(err)
        console.error("WebSocket connection error:", err)
    })
}



export const disconnectSocket = () => {
    if (stompClient && stompClient.connected) {
        stompClient.disconnect(() => console.log(">>> DISCONNECT"))
        stompClient = null
    } else {
        console.warn("Cannot disconnect: WebSocket not connected yet")
    }
}


export const sendGamePlay = (payload) => {
    if (stompClient) {
        stompClient.send('/app/gameplay', {}, JSON.stringify(payload))
    } else {
        console.warn("Cannot send: WebSocket not connected yet")
    }
}
