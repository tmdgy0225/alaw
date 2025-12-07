import React from "react";

interface Props {
  onSelect: (text: string) => void;
}

function ContractOriginalPage({ onSelect }: Props) {
  return (
    <div className="page-container">
      <h2 className="page-title">임대차 계약서 원문</h2>
      <p className="page-caption">OCR로 추출된 임대차 계약 내용을 확인할 수 있습니다.</p>

      <div className="doc-box">

        <p>
          임차인은 본 계약 체결과 동시에 임대인에게 보증금{" "}
          <span className="highlight" onClick={() => onSelect("보증금 5천만원 조항")}>
            50,000,000원
          </span>
          을 지급하며, 임대인은 이를 수령함과 동시에 목적물에 대한 사용·수익 권한을 임차인에게 부여한다. 
          임차인은 매월 1일에 월 차임{" "}
          <span className="highlight" onClick={() => onSelect("월 차임 120만원 조항")}>
            1,200,000원
          </span>
          을 지급하여야 하며, 2회 연속 연체 시 임대인은 별도의 최고 없이 계약을 해지할 수 있다.
        </p>

        <p>
          건물의 주요 구조부, 급배수 설비 등의 중대한 하자에 대한 수리 책임은{" "}
          <span className="highlight" onClick={() => onSelect("임대인 수리 책임")}>
            임대인
          </span>
          에게 있으며, 임차인의 고의 또는 중과실로 인한 파손은 임차인의 책임으로 한다. 
          임차인은 목적물을 선량한 관리자의 주의의무로 사용해야 하며,{" "}
          <span className="highlight" onClick={() => onSelect("무단 용도 변경·전대 금지")}>
            임대인의 사전 서면 동의 없이 용도 변경·전대·무단 공사
          </span>
          등을 할 수 없다.
        </p>

        <p>
          임차인은 전구 교체, 도어락 배터리 교체 등 경미한 수선 비용을 부담해야 한다. 
          임대인은 필요 시 목적물 안전점검을 위해 방문할 수 있으나{" "}
          <span className="highlight" onClick={() => onSelect("임대인 방문 사전 통지")}>
            24시간 전 사전 통지
          </span>
          를 해야 한다. 단, 누수·정전 등 긴급 위험 발생 시 즉시 출입이 가능하다.
        </p>

        <p>
          계약 기간은 2025년 3월 1일부터 2027년 2월 28일까지이며, 기간 만료 2개월 전 갱신 의사 표시가 없으면 종료된다. 
          다만 관련 법령에 따른{" "}
          <span className="highlight" onClick={() => onSelect("계약갱신요구권")}>
            계약갱신요구권
          </span>
          은 적용된다.
        </p>

        <p>
          계약 종료 시 임차인은 목적물을 원상복구하여 반환해야 하며, 임대인은 반환일로부터{" "}
          <span className="highlight" onClick={() => onSelect("보증금 반환 기한 30일")}>
            30일 이내
          </span>
          에 보증금을 반환해야 한다. 다만 미납 관리비, 손해배상금 등은 보증금에서 공제할 수 있다.
        </p>

        <p>
          안전사고에 대해 임차인의 과실이 있을 경우 임차인이 책임을 부담하며, 건물 구조적 결함 등은 임대인이 책임진다. 
          분쟁 발생 시 우선 협의로 해결하되 해결되지 않으면 관할 법원에서 해결한다.
        </p>

      </div>
    </div>
  );
}

export default ContractOriginalPage;
