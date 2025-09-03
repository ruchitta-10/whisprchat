const Header = ({ isConnected }) => {
  return (
    <header className="bg-gradient-to-br from-indigo-500 to-violet-500 text-white px-8 py-6">
      <div className="flex flex-col gap-1">
        <h1 className="flex items-center gap-2 text-xl font-bold m-0">
          <span className="text-2xl">💬</span>
          Whispr Chat
        </h1>
        <p className="text-sm opacity-90 m-0">Anonymous one-on-one text chat</p>
        <div className="flex items-center gap-1 mt-2 text-xs opacity-80">
          <div className={`w-2 h-2 rounded-full transition-colors ${isConnected ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
          <span>{isConnected ? 'Connected' : 'Connecting...'}</span>
        </div>
      </div>
    </header>
  )
}

export default Header