const StatusBar = ({ status, onFindStranger, onLeaveChat }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'idle':
        return {
          message: 'Click "New Chat" to start chatting with a stranger',
          button: { text: 'New Chat', action: onFindStranger, variant: 'primary' },
          icon: '🎯'
        }
      case 'waiting':
        return {
          message: 'Looking for someone to chat with...',
          button: { text: 'Cancel', action: onLeaveChat, variant: 'secondary' },
          icon: '⏳'
        }
      case 'chatting':
        return {
          message: 'You\'re chatting with a stranger',
          button: { text: 'End Chat', action: onLeaveChat, variant: 'danger' },
          icon: '💭'
        }
      default:
        return {
          message: 'Ready to chat',
          button: null,
          icon: '💬'
        }
    }
  }

  const config = getStatusConfig()

  return (
    <div className="flex items-center justify-between px-8 py-4 bg-gray-50 border-b border-gray-200 gap-4">
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <span className="text-base">{config.icon}</span>
        <span className="text-sm text-gray-600 font-medium truncate">{config.message}</span>
      </div>
      {config.button && (
        <button
          className={
            `inline-flex items-center gap-2 px-4 py-2 rounded-md border text-sm font-medium transition-colors whitespace-nowrap ` +
            `${config.button.variant === 'primary' ? 'bg-indigo-500 border-indigo-500 text-white hover:bg-indigo-600' : ''} ` +
            `${config.button.variant === 'secondary' ? 'bg-white border-gray-300 text-gray-800 hover:bg-gray-100' : ''} ` +
            `${config.button.variant === 'danger' ? 'bg-rose-500 border-rose-500 text-white hover:bg-rose-600' : ''}`
          }
          onClick={config.button.action}
          disabled={status === 'waiting'}
        >
          {status === 'waiting' && (
            <span className="inline-block w-3.5 h-3.5 border-2 border-transparent border-t-current rounded-full animate-spin"></span>
          )}
          {config.button.text}
        </button>
      )}
    </div>
  )
}

export default StatusBar