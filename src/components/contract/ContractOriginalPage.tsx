type Props = {
  onSelect: (text: string) => void
}

function ContractOriginalPage({ onSelect }: Props) {
  return (
    <div className="page-container">
      <h2 className="page-title">계약서 원문 보기</h2>
      <p className="page-caption">OCR로 추출된 계약서 내용을 확인할 수 있습니다.</p>

      <div className="doc-box">
        <p>
          본 계약은 회사와 근로자 간의 근로 관계를 규정하는 것으로,
          근로자는 회사의 업무 지시에 따라 성실히 근무하여야 합니다.
        </p>
        <p>
          근로 시간은 주당{' '}
          <span className="highlight" onClick={() => onSelect('주 40시간')}>
            주 40시간
          </span>
          을 원칙으로 하며, 이를 초과하는 근로에 대해서는 관련 법령에 따른
          수당이 지급됩니다.
        </p>
        <p>
          계약의{' '}
          <span className="highlight" onClick={() => onSelect('계약 해지')}>
            계약 해지
          </span>
          는 서면 통지로 이루어지며, 해지 사유와 효력 발생일을 명시하여야
          합니다.
        </p>
      </div>
    </div>
  )
}

export default ContractOriginalPage
