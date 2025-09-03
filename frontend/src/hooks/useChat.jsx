import { useState, useEffect, useCallback } from 'react'
import { useSocket } from './useSocket'

export const useChat = () => {
  const { socket, isConnected, emit, on, off } = useSocket()
  const [status, setStatus] = useState('idle') // idle, waiting, matched, chatting
  const [room, setRoom] = useState(null)
  const [messages, setMessages] = useState([])
  const [partnerTyping, setPartnerTyping] = useState(false)

  const addSystemMessage = useCallback((text) => {
    setMessages(prev => [...prev, { 
      id: Date.now(), 
      system: true, 
      text, 
      timestamp: Date.now() 
    }])
  }, [])

  const addMessage = useCallback((message) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      ...message,
      timestamp: message.timestamp || Date.now()
    }])
  }, [])

  useEffect(() => {
    if (!socket) return

    const handleWaiting = () => {
      setStatus('waiting')
      addSystemMessage('Looking for someone to chat with...')
    }

    const handleMatched = (data) => {
      setRoom(data.roomId)
      setStatus('chatting')
      addSystemMessage('You\'re now chatting with a stranger. Say hello!')
    }

    const handleMessage = (message) => {
      addMessage({
        from: 'stranger',
        text: message.text,
        timestamp: message.ts
      })
      setPartnerTyping(false)
    }

    const handlePartnerLeft = () => {
      addSystemMessage('Stranger has disconnected.')
      setStatus('idle')
      setRoom(null)
      setPartnerTyping(false)
    }

    const handleTyping = () => {
      setPartnerTyping(true)
    }

    const handleStopTyping = () => {
      setPartnerTyping(false)
    }

    on('waiting', handleWaiting)
    on('matched', handleMatched)
    on('message', handleMessage)
    on('partner_left', handlePartnerLeft)
    on('typing', handleTyping)
    on('stop_typing', handleStopTyping)

    return () => {
      off('waiting', handleWaiting)
      off('matched', handleMatched)
      off('message', handleMessage)
      off('partner_left', handlePartnerLeft)
      off('typing', handleTyping)
      off('stop_typing', handleStopTyping)
    }
  }, [socket, on, off, addSystemMessage, addMessage])

  const findStranger = useCallback(() => {
    if (!isConnected) return
    setMessages([])
    setPartnerTyping(false)
    emit('find')
    setStatus('waiting')
  }, [isConnected, emit])

  const sendMessage = useCallback((text) => {
    if (!text.trim() || !isConnected || !room) return
    
    emit('message', { roomId: room, text: text.trim() })
    addMessage({
      from: 'me',
      text: text.trim()
    })
  }, [isConnected, room, emit, addMessage])

  const leaveChat = useCallback(() => {
    if (!isConnected) return
    
    if (room) {
      emit('leave', room)
    }
    
    setRoom(null)
    setStatus('idle')
    setPartnerTyping(false)
    addSystemMessage('You have left the chat.')
  }, [isConnected, room, emit, addSystemMessage])

  const sendTyping = useCallback(() => {
    if (room && isConnected) {
      emit('typing', room)
    }
  }, [room, isConnected, emit])

  const sendStopTyping = useCallback(() => {
    if (room && isConnected) {
      emit('stop_typing', room)
    }
  }, [room, isConnected, emit])

  return {
    status,
    room,
    messages,
    partnerTyping,
    isConnected,
    findStranger,
    sendMessage,
    leaveChat,
    sendTyping,
    sendStopTyping
  }
}