import { Newspaper, CheckCircle, Award, Globe, TrendingUp, FileText, Building, Search } from "lucide-react";

export default function PressPage() {
  return (
    <>
      {/* 히어로 */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <Newspaper className="mx-auto mb-4 h-16 w-16" />
          <h1 className="text-4xl font-bold mb-2">언론사송출</h1>
          <p className="text-xl">Press Release</p>
        </div>
      </section>

      {/* 소개 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">언론사송출이란?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                언론사송출은 기업의 보도자료를 주요 언론사 및 뉴스 매체를 통해
                배포하는 PR 서비스입니다. 네이버 뉴스, 다음 뉴스 등 포털 뉴스 섹션에
                기사가 노출됩니다.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                공신력 있는 언론 매체에 기사가 게재되어 기업 신뢰도와 브랜드 가치를
                높일 수 있으며, 검색 결과에서 뉴스 기사로 노출되어 온라인 평판 관리에도
                효과적입니다.
              </p>
              <p className="text-gray-600 leading-relaxed">
                오렌지향기는 전문 에디터의 보도자료 작성 지원부터 150개 이상의
                제휴 언론사 배포까지 원스톱으로 제공합니다.
              </p>
            </div>
            <div className="bg-gray-100  p-8">
              <h3 className="text-xl font-bold mb-4">제휴 언론사</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>경제지 (이데일리, 머니투데이, 아시아경제 등)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>IT/테크 매체 (전자신문, 디지털타임스 등)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>산업 전문지 (각 업종별 전문 매체)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>지역 언론 (지역일보, 지역방송)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>온라인 뉴스 (뉴스웨이, 뉴스핌 등)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 특징 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">언론사송출의 효과</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white  p-6 shadow-sm">
              <Award className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">기업 신뢰도 상승</h3>
              <p className="text-gray-600">
                공신력 있는 언론 매체에 기사가 게재되어
                기업의 신뢰도와 전문성을 높일 수 있습니다.
              </p>
            </div>
            <div className="bg-white  p-6 shadow-sm">
              <Search className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">검색 결과 노출</h3>
              <p className="text-gray-600">
                회사명, 브랜드명 검색 시 뉴스 기사가 노출되어
                온라인 평판 관리에 효과적입니다.
              </p>
            </div>
            <div className="bg-white  p-6 shadow-sm">
              <Globe className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">포털 뉴스 노출</h3>
              <p className="text-gray-600">
                네이버, 다음 등 포털 뉴스 섹션에 노출되어
                대규모 잠재 고객에게 도달할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 활용 사례 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">언론사송출 활용 사례</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border  p-6">
              <Building className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">신제품/서비스 출시</h3>
              <p className="text-sm text-gray-600">새로운 제품이나 서비스 런칭 소식을 언론을 통해 알려 초기 인지도를 확보합니다.</p>
            </div>
            <div className="border  p-6">
              <Award className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">수상/인증 홍보</h3>
              <p className="text-sm text-gray-600">기업이 받은 상, 인증, 특허 등을 뉴스화하여 전문성을 어필합니다.</p>
            </div>
            <div className="border  p-6">
              <TrendingUp className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">실적/성과 발표</h3>
              <p className="text-sm text-gray-600">매출 성장, 투자 유치, 사업 확장 등 긍정적인 성과를 홍보합니다.</p>
            </div>
            <div className="border  p-6">
              <FileText className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">행사/이벤트 홍보</h3>
              <p className="text-sm text-gray-600">세미나, 컨퍼런스, 프로모션 등 각종 행사를 뉴스로 알립니다.</p>
            </div>
            <div className="border  p-6">
              <Globe className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">해외 진출/제휴</h3>
              <p className="text-sm text-gray-600">글로벌 확장, 해외 기업과의 제휴 소식을 홍보합니다.</p>
            </div>
            <div className="border  p-6">
              <Newspaper className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">평판 관리</h3>
              <p className="text-sm text-gray-600">긍정적인 뉴스 기사로 온라인 검색 결과를 개선합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 진행 프로세스 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">진행 프로세스</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-bold mb-2">상담 및 기획</h3>
              <p className="text-sm text-gray-600">홍보 목적 파악, 뉴스 가치 분석, 배포 전략 수립</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-bold mb-2">보도자료 작성</h3>
              <p className="text-sm text-gray-600">전문 에디터의 보도자료 작성 또는 수정</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-bold mb-2">언론사 배포</h3>
              <p className="text-sm text-gray-600">150개+ 제휴 언론사 동시 배포</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-bold mb-2">결과 리포팅</h3>
              <p className="text-sm text-gray-600">게재 URL 공유, 노출 현황 보고</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">자주 묻는 질문</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            <div className="border  p-6">
              <h3 className="font-bold mb-2">Q. 보도자료를 직접 작성해야 하나요?</h3>
              <p className="text-gray-600">아니요, 전문 에디터가 보도자료 작성을 도와드립니다. 기본 정보만 제공해 주시면 뉴스 가치 있는 보도자료로 작성해 드립니다. 이미 작성된 보도자료가 있다면 검토 후 수정 보완도 가능합니다.</p>
            </div>
            <div className="border  p-6">
              <h3 className="font-bold mb-2">Q. 몇 개 언론사에 배포되나요?</h3>
              <p className="text-gray-600">기본 패키지 기준 150개 이상의 제휴 언론사에 동시 배포됩니다. 프리미엄 패키지의 경우 주요 경제지, 방송사 등 영향력 있는 매체 위주로 집중 배포가 가능합니다.</p>
            </div>
            <div className="border  p-6">
              <h3 className="font-bold mb-2">Q. 네이버 뉴스에 꼭 노출되나요?</h3>
              <p className="text-gray-600">네이버 뉴스 제휴 언론사를 통해 배포되므로 대부분 네이버 뉴스에 노출됩니다. 다만, 뉴스 가치가 낮거나 광고성이 강한 경우 노출이 제한될 수 있습니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">언론 홍보로 기업 가치를 높이세요</h2>
          <p className="text-xl mb-8">전문 컨설턴트가 무료로 맞춤 상담을 제공합니다.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:070-5050-2719"
              className="inline-block  bg-white px-8 py-4 font-semibold text-orange-500 hover:bg-gray-100 transition"
            >
              전화 상담: 070-5050-2719
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
