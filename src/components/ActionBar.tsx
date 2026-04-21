interface Props {
  canUndo: boolean
  onUndo: () => void
  onPause: () => void
  onFinish: () => void
}

export default function ActionBar({ canUndo, onUndo, onPause, onFinish }: Props) {
  return (
    <div className="flex gap-2 px-4 py-3 bg-[rgba(0,0,0,0.25)]">
      <button
        onClick={onUndo}
        disabled={!canUndo}
        className={`flex-1 py-3 rounded-xl text-base font-medium transition-all ${
          canUndo ? 'btn-warn' : 'bg-[rgba(255,255,255,0.05)] text-[#805050]'
        }`}
      >
        撤回
      </button>
      <button
        onClick={onPause}
        className="flex-1 py-3 btn-outline rounded-xl text-base"
      >
        暂停
      </button>
      <button
        onClick={onFinish}
        className="flex-1 py-3 btn-danger rounded-xl text-base"
      >
        结束
      </button>
    </div>
  )
}
