import { useState, useRef, useEffect } from 'react'

const MessageInput = ({ 
  onSendMessage, 
  onTyping, 
  onStopTyping, 
  disabled = false 
}) => {
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const inputRef = useRef(null)
  const typingTimeoutRef = useRef(null)

  const handleInputChange = (e) => {
    const value = e.target.value
    setInput(value)

    // Handle typing indicators
    if (value.trim() && !isTyping) {
      setIsTyping(true)
      onTyping?.()
    }

    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }

    // Set new timeout to stop typing indicator
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false)
      onStopTyping?.()
    }, 1000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim() || disabled) return

    onSendMessage(input.trim())
    setInput('')
    setIsTyping(false)
    onStopTyping?.()

    // Clear typing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
    }
  }, [])

  return (
    <form className="px-8 py-6 bg-white border-t border-gray-200" onSubmit={handleSubmit}>
      <div className="flex gap-2 items-end">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={disabled ? "Connect to start chatting..." : "Type a message..."}
          disabled={disabled}
          maxLength={500}
          autoComplete="off"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm leading-6 bg-gray-50 text-gray-900 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-0 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed min-h-10"
        />
        <button 
          type="submit" 
          className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-indigo-500 text-white transition disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-indigo-600"
          disabled={!input.trim() || disabled}
          aria-label="Send message"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </div>
      {input.length > 450 && (
        <div className="text-right text-xs text-gray-400 mt-1">
          {input.length}/500
        </div>
      )}
    </form>
  )
}

export default MessageInput