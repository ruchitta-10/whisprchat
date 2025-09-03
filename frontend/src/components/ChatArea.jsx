import { useEffect, useRef } from 'react'
import Message from './Message'

const ChatArea = ({ messages, partnerTyping }) => {
  const messagesEndRef = useRef(null)
  const containerRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'end'
    })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, partnerTyping])

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gray-50" ref={containerRef}>
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 scroll-smooth">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center flex-1 gap-4 text-gray-600">
            <div className="text-5xl opacity-50">💬</div>
            <h3 className="text-lg font-semibold m-0">No messages yet</h3>
            <p className="text-sm max-w-[300px] m-0">Start a conversation by finding a stranger to chat with</p>
          </div>
        ) : (
          messages.map((message) => (
            <Message key={message.id} message={message} />
          ))
        )}
        
        {partnerTyping && (
          <div className="flex flex-col items-start gap-1 max-w-[85%] animate-[messageSlideIn_0.25s_ease-in-out]">
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-[typingDot_1.4s_ease-in-out_infinite_both]" style={{animationDelay:'-0.32s'}}></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-[typingDot_1.4s_ease-in-out_infinite_both]" style={{animationDelay:'-0.16s'}}></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-[typingDot_1.4s_ease-in-out_infinite_both]"></span>
              </div>
            </div>
            <div className="text-xs text-gray-400 italic ml-2">Stranger is typing...</div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
    </div>
  )
}

export default ChatArea