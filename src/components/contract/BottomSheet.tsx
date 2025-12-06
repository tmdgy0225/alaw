import { useRef, useState } from 'react'
import './contractCarousel.css'

type Props = {
  selectedText: string | null
  onClose: () => void
}

function BottomSheet({ selectedText, onClose }: Props) {
  const [height, setHeight] = useState(240)
  const startY = useRef(0)
  const startHeight = useRef(240)

  const minHeight = 160
  const maxHeight = 600

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    startY.current = e.touches[0].clientY
    startHeight.current = height
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const currentY = e.touches[0].clientY
    const diff = startY.current - currentY
    let nextHeight = startHeight.current + diff
    if (nextHeight < minHeight) nextHeight = minHeight
    if (nextHeight > maxHeight) nextHeight = maxHeight
    setHeight(nextHeight)
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const endY = e.changedTouches[0].clientY
    const diff = endY - startY.current
    if (diff > 80) onClose()
  }

  return (
    <div
      className="bottom-sheet"
      style={{ height }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="sheet-handle" />
      <h3 className="sheet-title">선택된 문구</h3>
      <p className="sheet-selected-text">{selectedText || '선택된 문구가 없습니다.'}</p>

      <h4 className="sheet-label">LLM API Key</h4>
      <input className="sheet-input" placeholder="API Key를 입력하세요" />

      <div className="sheet-divider" />

      <p className="sheet-placeholder">
        선택한 문장이나 단어에 대해 RAG로 학습된 LLM이 설명을 제공하는 영역입니다.
        실제 서비스에서는 이곳에 API 응답 결과가 표시됩니다.
      </p>
    </div>
  )
}

export default BottomSheet
