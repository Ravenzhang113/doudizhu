interface PlayerInputProps {
  position: 'left' | 'center' | 'right'
  label: string
  value: string
  onChange: (value: string) => void
}

const positionLabels = { left: '左', center: '中', right: '右' }

export default function PlayerInput({ position, value, onChange }: PlayerInputProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#FFE8A0] to-[#D4A017] flex items-center justify-center text-xl font-bold text-[#5C3A10] shadow-md">
        {positionLabels[position]}
      </div>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="玩家名"
        className="w-28 px-3 py-2.5 input-field text-center text-lg"
        maxLength={8}
      />
    </div>
  )
}
