const Message = ({ message }) => {
  if (message.system) {
    return (
      <div className="self-center max-w-full animate-[messageSlideIn_0.25s_ease-out]">
        <div className="flex items-center gap-1 px-3 py-2 bg-indigo-50 text-gray-600 rounded-full text-sm italic">
          <span className="text-sm">ℹ️</span>
          {message.text}
        </div>
      </div>
    )
  }

  const isMe = message.from === 'me'
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <div className={`flex flex-col max-w-[85%] animate-[messageSlideIn_0.25s_ease-out] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}>
      <div className={`${isMe ? 'bg-indigo-500 text-white border-indigo-500' : 'bg-white text-gray-800 border-gray-200'} border rounded-lg px-3 py-2 shadow-sm`}>
        <div className="text-sm leading-6 break-words mb-1">{message.text}</div>
        <div className={`flex items-center justify-between gap-2 text-[0.75rem] opacity-70 ${isMe ? 'text-white' : 'text-gray-400'}`}>
          <span className="font-medium">{isMe ? 'You' : 'Stranger'}</span>
          <span className="text-[0.6875rem]">{formatTime(message.timestamp)}</span>
        </div>
      </div>
    </div>
  )
}

export default Message