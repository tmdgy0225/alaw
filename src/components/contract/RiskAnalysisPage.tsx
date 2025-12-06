type Props = {
  onSelect: (text: string) => void
}

function RiskAnalysisPage({ onSelect }: Props) {
  return (
    <div className="page-container">
      <h2 className="page-title">위험 요소 분석</h2>
      <p className="page-caption">AI가 사용자에게 불리할 수 있는 부분을 표시했습니다.</p>

      <div className="doc-box">
        <p>
          계약 해지 사유가 모호하게 작성되어 있어, 회사가 일방적으로{' '}
          <span className="highlight" onClick={() => onSelect('해지권 남용')}>
            해지권을 남용
          </span>
          할 위험이 있습니다.
        </p>
        <p>
          초과 근로 수당의 산정 방식이 명확하지 않아, 실제 지급 시 분쟁이
          발생할 수 있습니다.
        </p>
        <p>
          분쟁 발생 시{' '}
          <span className="highlight" onClick={() => onSelect('중재 조항')}>
            중재 조항
          </span>
          이 회사에 유리하게 설정되어 있어, 근로자에게 불리할 수 있습니다.
        </p>
      </div>
    </div>
  )
}

export default RiskAnalysisPage
