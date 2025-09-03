import { useChat } from './hooks/useChat'
import Header from './components/Header'
import StatusBar from './components/StatusBar'
import ChatArea from './components/ChatArea'
import MessageInput from './components/MessageInput'
import './index.css'

export default function App() {
  const {
    status,
    messages,
    partnerTyping,
    isConnected,
    findStranger,
    sendMessage,
    leaveChat,
    sendTyping,
    sendStopTyping
  } = useChat()

  const canSendMessage = (status === 'chatting' && isConnected)

  return (
    <div className="w-full max-w-[900px] h-screen bg-white rounded-none md:rounded-2xl shadow-2xl flex flex-col overflow-hidden relative mx-auto">
      <Header isConnected={isConnected} />
      
      <main className="flex-1 flex flex-col min-h-0">
        <StatusBar 
          status={status}
          onFindStranger={findStranger}
          onLeaveChat={leaveChat}
        />
        
        <ChatArea 
          messages={messages}
          partnerTyping={partnerTyping}
        />
        
        <MessageInput
          onSendMessage={sendMessage}
          onTyping={sendTyping}
          onStopTyping={sendStopTyping}
          disabled={!canSendMessage}
        />
      </main>
      
      <footer className="px-6 py-4 bg-gray-100 border-t border-gray-200">
        <div className="flex justify-between items-center text-xs text-gray-500 gap-4">
          <span>Built with Socket.IO</span>
        </div>
      </footer>
    </div>
  )
}
