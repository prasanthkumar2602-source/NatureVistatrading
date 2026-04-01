export default function Toast({ message, type, onClose }) {
  const bg = type === 'success' ? 'bg-success' : type === 'error' ? 'bg-error' : 'bg-warning'
  
  return (
    <div className="fixed bottom-6 right-6 z-[9999] toast-enter">
      <div className={`${bg} text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-[300px]`}>
        <span className="text-xl">
          {type === 'success' ? '✓' : type === 'error' ? '✕' : '⚠'}
        </span>
        <p className="font-medium text-sm flex-1">{message}</p>
        <button onClick={onClose} className="text-white/80 hover:text-white transition-colors ml-2 text-lg cursor-pointer">
          ✕
        </button>
      </div>
    </div>
  )
}
