import { Share2, CheckCircle, MessageSquare, BookOpen, Users, TrendingUp, Search, Star } from "lucide-react";

export default function ViralAdPage() {
  return (
    <>
      {/* 히어로 */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <Share2 className="mx-auto mb-4 h-16 w-16" />
          <h1 className="text-4xl font-bold mb-2">바이럴광고</h1>
          <p className="text-xl">Viral Marketing</p>
        </div>
      </section>

      {/* 소개 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">바이럴광고란?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                바이럴광고는 블로그, 카페, 커뮤니티, 지식인 등 다양한 온라인 채널을 통해
                자연스러운 입소문을 유도하는 마케팅 기법입니다.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                실제 사용 후기와 경험담 형태로 작성되어 광고처럼 느껴지지 않으면서도
                신뢰도 높은 정보를 제공하여 구매 결정에 긍정적인 영향을 미칩니다.
              </p>
              <p className="text-gray-600 leading-relaxed">
                오렌지향기는 업종별 전문 작가진과 체계적인 품질 관리 시스템을 통해
                자연스럽고 효과적인 바이럴 콘텐츠를 제작합니다.
              </p>
            </div>
            <div className="bg-gray-100  p-8">
              <h3 className="text-xl font-bold mb-4">바이럴 채널</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>네이버 블로그 (파워블로그, 일반블로그)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>네이버 카페 (맘카페, 지역카페, 관심사카페)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>네이버 지식인</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>커뮤니티 (뽐뿌, 디시, 클리앙 등)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>구글 블로그, 티스토리</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 특징 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">바이럴광고의 특징</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white  p-6 shadow-sm">
              <Star className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">높은 신뢰도</h3>
              <p className="text-gray-600">
                실제 사용자의 후기 형태로 작성되어
                일반 광고 대비 높은 신뢰도와 설득력을 가집니다.
              </p>
            </div>
            <div className="bg-white  p-6 shadow-sm">
              <Search className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">검색 노출</h3>
              <p className="text-gray-600">
                작성된 콘텐츠가 검색 결과에 지속적으로 노출되어
                장기적인 마케팅 효과를 기대할 수 있습니다.
              </p>
            </div>
            <div className="bg-white  p-6 shadow-sm">
              <TrendingUp className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">구매 전환</h3>
              <p className="text-gray-600">
                구매 검토 단계의 고객에게 결정적인 정보를 제공하여
                실제 구매로 이어지는 전환율이 높습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 서비스 종류 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">바이럴 서비스 종류</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border  p-6 text-center">
              <BookOpen className="w-10 h-10 text-orange-500 mx-auto mb-4" />
              <h3 className="font-bold mb-2">블로그 마케팅</h3>
              <p className="text-sm text-gray-600">파워블로거, 일반 블로거를 통한 체험단 및 리뷰 콘텐츠</p>
            </div>
            <div className="border  p-6 text-center">
              <Users className="w-10 h-10 text-orange-500 mx-auto mb-4" />
              <h3 className="font-bold mb-2">카페 마케팅</h3>
              <p className="text-sm text-gray-600">맘카페, 지역카페 등 타겟 카페 내 자연스러운 홍보</p>
            </div>
            <div className="border  p-6 text-center">
              <MessageSquare className="w-10 h-10 text-orange-500 mx-auto mb-4" />
              <h3 className="font-bold mb-2">지식인 마케팅</h3>
              <p className="text-sm text-gray-600">관련 질문에 대한 전문적인 답변으로 브랜드 노출</p>
            </div>
            <div className="border  p-6 text-center">
              <Share2 className="w-10 h-10 text-orange-500 mx-auto mb-4" />
              <h3 className="font-bold mb-2">커뮤니티 마케팅</h3>
              <p className="text-sm text-gray-600">타겟 커뮤니티 내 자연스러운 정보 공유 및 추천</p>
            </div>
          </div>
        </div>
      </section>

      {/* 진행 프로세스 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">진행 프로세스</h2>
          <div className="grid md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="w-14 h-14 bg-orange-500 text-white  flex items-center justify-center text-xl font-bold mx-auto mb-3">1</div>
              <h3 className="font-bold mb-1 text-sm">상담 및 기획</h3>
              <p className="text-xs text-gray-600">업종 분석, 타겟 설정, 채널 선정</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-orange-500 text-white  flex items-center justify-center text-xl font-bold mx-auto mb-3">2</div>
              <h3 className="font-bold mb-1 text-sm">키워드 분석</h3>
              <p className="text-xs text-gray-600">검색량 분석, 경쟁 키워드 조사</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-orange-500 text-white  flex items-center justify-center text-xl font-bold mx-auto mb-3">3</div>
              <h3 className="font-bold mb-1 text-sm">콘텐츠 제작</h3>
              <p className="text-xs text-gray-600">전문 작가 배정, 콘텐츠 작성</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-orange-500 text-white  flex items-center justify-center text-xl font-bold mx-auto mb-3">4</div>
              <h3 className="font-bold mb-1 text-sm">검수 및 발행</h3>
              <p className="text-xs text-gray-600">품질 검수, 채널별 발행</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-orange-500 text-white  flex items-center justify-center text-xl font-bold mx-auto mb-3">5</div>
              <h3 className="font-bold mb-1 text-sm">리포팅</h3>
              <p className="text-xs text-gray-600">URL 공유, 노출 현황 보고</p>
            </div>
          </div>
        </div>
      </section>

      {/* 왜 오렌지향기인가 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">왜 오렌지향기인가?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100  flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-orange-500">500+</span>
              </div>
              <h3 className="font-bold mb-2">전문 작가진</h3>
              <p className="text-gray-600 text-sm">업종별 전문 작가 500명 이상 보유</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100  flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-orange-500">100%</span>
              </div>
              <h3 className="font-bold mb-2">수기 작성</h3>
              <p className="text-gray-600 text-sm">AI 아닌 100% 수기 작성으로 자연스러운 콘텐츠</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100  flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-orange-500">3단계</span>
              </div>
              <h3 className="font-bold mb-2">품질 검수</h3>
              <p className="text-gray-600 text-sm">작성-1차검수-최종검수 3단계 품질 관리</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">자주 묻는 질문</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            <div className="bg-white border  p-6">
              <h3 className="font-bold mb-2">Q. 바이럴 콘텐츠는 얼마나 오래 유지되나요?</h3>
              <p className="text-gray-600">블로그, 카페 등에 작성된 콘텐츠는 삭제하지 않는 한 영구적으로 유지됩니다. 검색 엔진에 지속적으로 노출되어 장기적인 마케팅 효과를 기대할 수 있습니다.</p>
            </div>
            <div className="bg-white border  p-6">
              <h3 className="font-bold mb-2">Q. 체험단 운영도 가능한가요?</h3>
              <p className="text-gray-600">네, 제품 체험단, 서비스 체험단 운영이 가능합니다. 체험단 모집부터 제품 발송, 리뷰 수거까지 전 과정을 대행해 드립니다.</p>
            </div>
            <div className="bg-white border  p-6">
              <h3 className="font-bold mb-2">Q. 검색 상위 노출이 보장되나요?</h3>
              <p className="text-gray-600">검색 알고리즘 특성상 상위 노출을 100% 보장하기는 어렵습니다. 다만, 최적화된 키워드 전략과 양질의 콘텐츠로 상위 노출 가능성을 최대화합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">바이럴 마케팅으로 입소문을 만드세요</h2>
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
