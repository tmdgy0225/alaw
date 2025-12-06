type Props = {
  onSelect: (text: string) => void
}

function ClauseSummaryPage({ onSelect }: Props) {
  return (
    <div className="page-container">
      <h2 className="page-title">조항 요약 보기</h2>
      <p className="page-caption">AI가 핵심 조항만 골라 이해하기 쉽게 요약했습니다.</p>

      <div className="doc-box">
        <p>
          근로 시간은 기본적으로{' '}
          <span className="highlight" onClick={() => onSelect('주 40시간')}>
            주 40시간
          </span>
          이며, 초과 근로 시 추가 수당이 지급됩니다.
        </p>
        <p>
          급여는 매월 말일에 지급되며,{' '}
          <span className="highlight" onClick={() => onSelect('성과급')}>
            성과급
          </span>
          은 회사의 평가 기준에 따라 별도로 책정됩니다.
        </p>
        <p>
          계약 해지 시에는 최소{' '}
          <span className="highlight" onClick={() => onSelect('30일 전 서면 통지')}>
            30일 전 서면 통지
          </span>
          가 필요합니다.
        </p>
      </div>
    </div>
  )
}

export default ClauseSummaryPage
