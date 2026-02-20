import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'

const GATEWAY_URL = import.meta.env.VITE_GATEWAY_URL || 'http://localhost:6001'
const GATEWAY_ROOM = import.meta.env.VITE_GATEWAY_ROOM || '' // e.g. "54545" – join this room to receive room-targeted broadcasts

/**
 * Connect to the Realtime Gateway and listen for broadcast events.
 * @param {string | string[]} eventNames - Event name(s) to listen for (default: receive-message). Use same as admin "Event Name", e.g. "pharmacy-notifications"
 * @returns {{ lastMessage: object | null, connected: boolean, messages: array }}
 */
export function useGatewayBroadcast(eventNames = 'receive-message') {
  const [lastMessage, setLastMessage] = useState(null)
  const [messages, setMessages] = useState([])
  const [connected, setConnected] = useState(false)

  const names = Array.isArray(eventNames) ? eventNames : [eventNames]

  useEffect(() => {
    const socket = io(GATEWAY_URL, {
      path: '/socket.io',
      transports: ['polling', 'websocket'],
      withCredentials: false,
    })

    socket.on('connect', () => {
      setConnected(true)
      if (GATEWAY_ROOM) {
        socket.emit('join-room', GATEWAY_ROOM)
        console.log('[Gateway] Joined room:', GATEWAY_ROOM)
      }
    })
    socket.on('disconnect', () => setConnected(false))
    socket.on('connect_error', (err) => {
      setConnected(false)
      console.warn('[Gateway] Connection error:', err.message)
    })

    // Log every event received (so you can see in console what the server sends)
    socket.onAny((eventName, ...args) => {
      console.log('[Gateway] Event received:', eventName, args)
    })

    const onPayload = (payload) => {
      setLastMessage(payload)
      setMessages((prev) => [{ ...payload, id: Date.now() + Math.random() }, ...prev].slice(0, 50))
    }

    names.forEach((name) => socket.on(name, onPayload))

    return () => {
      names.forEach((name) => socket.off(name))
      socket.offAny()
      socket.disconnect()
    }
  }, [names.join(',')])

  return { lastMessage, connected, messages }
}
