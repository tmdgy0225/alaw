import React, { useRef, useState } from 'react'
import './contractCarousel.css'
import ContractOriginalPage from './ContractOriginalPage'
import ClauseSummaryPage from './ClauseSummaryPage'
import RiskAnalysisPage from './RiskAnalysisPage'
import BottomSheet from './BottomSheet'

type PageId = 'original' | 'summary' | 'risk'
const pages: PageId[] = ['original', 'summary', 'risk']

function ContractCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedText, setSelectedText] = useState<string | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const touchStartX = useRef<number | null>(null)
  const touchEndX = useRef<number | null>(null)
  const minSwipeDistance = 40

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return

    const diff = touchStartX.current - touchEndX.current
    if (Math.abs(diff) < minSwipeDistance) return

    if (diff > 0 && currentIndex < pages.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else if (diff < 0 && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const handleHighlightClick = (text: string) => {
    setSelectedText(text)
    setSheetOpen(true)
  }

  return (
    <div className="phone-frame">
      <div className="phone-notch" />

      <div className="phone-header">
        <span className="header-title">AI 계약서 분석기</span>
        <span className="header-subtitle">내 계약서</span>
      </div>

      <div
        className="carousel-viewport"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="carousel-wrapper"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          <div className="carousel-page">
            <ContractOriginalPage onSelect={handleHighlightClick} />
          </div>
          <div className="carousel-page">
            <ClauseSummaryPage onSelect={handleHighlightClick} />
          </div>
          <div className="carousel-page">
            <RiskAnalysisPage onSelect={handleHighlightClick} />
          </div>
        </div>
      </div>

      <div className="indicator">
        {pages.map((_, i) => (
          <span key={i} className={i === currentIndex ? 'dot active' : 'dot'} />
        ))}
      </div>

      {sheetOpen && (
        <BottomSheet
          selectedText={selectedText}
          onClose={() => setSheetOpen(false)}
        />
      )}
    </div>
  )
}

export default ContractCarousel
