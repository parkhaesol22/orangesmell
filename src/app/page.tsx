import { Search, Image, Share2, Newspaper, Instagram, Target } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* 히어로 섹션 */}
      <section className="relative flex min-h-[400px] items-center justify-center">
        {/* 배경 이미지 */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero-bg.jpg')",
          }}
        >
          {/* 오버레이 */}
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* 텍스트 콘텐츠 */}
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl font-bold leading-relaxed md:text-5xl">
            오렌지향기는 광고주와 함께
            <br />
            사업 파트너로써 활동하는 것을 원칙으로 합니다.
          </h1>
        </div>
      </section>

      {/* 메뉴 카드 섹션 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">서비스 안내</h2>
            <p className="text-gray-600">오렌지향기가 제공하는 다양한 광고 서비스를 만나보세요</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 검색광고 */}
            <a
              href="/search-ad"
              className="group block bg-white p-6 border border-gray-200 transition hover:-translate-y-1"
            >
              <h3 className="flex items-center gap-2 text-xl font-bold mb-2 group-hover:text-orange-500">
                <Search className="w-6 h-6 text-orange-500" />
                검색광고
              </h3>
              <p className="text-sm text-gray-500 mb-3">Search Advertising</p>
              <p className="text-gray-600">네이버, 구글 등 검색엔진에서 키워드 기반으로 노출되는 광고 서비스입니다.</p>
            </a>

            {/* 배너광고 */}
            <a
              href="/banner-ad"
              className="group block bg-white p-6 border border-gray-200 transition hover:-translate-y-1"
            >
              <h3 className="flex items-center gap-2 text-xl font-bold mb-2 group-hover:text-orange-500">
                <Image className="w-6 h-6 text-orange-500" />
                배너광고
              </h3>
              <p className="text-sm text-gray-500 mb-3">Banner Advertising</p>
              <p className="text-gray-600">다양한 웹사이트에 이미지 배너를 통해 브랜드를 노출하는 광고 서비스입니다.</p>
            </a>

            {/* 바이럴광고 */}
            <a
              href="/viral-ad"
              className="group block bg-white p-6 border border-gray-200 transition hover:-translate-y-1"
            >
              <h3 className="flex items-center gap-2 text-xl font-bold mb-2 group-hover:text-orange-500">
                <Share2 className="w-6 h-6 text-orange-500" />
                바이럴광고
              </h3>
              <p className="text-sm text-gray-500 mb-3">Viral Marketing</p>
              <p className="text-gray-600">블로그, 카페 등을 통해 자연스럽게 입소문을 유도하는 마케팅 서비스입니다.</p>
            </a>

            {/* 언론사송출 */}
            <a
              href="/press"
              className="group block bg-white p-6 border border-gray-200 transition hover:-translate-y-1"
            >
              <h3 className="flex items-center gap-2 text-xl font-bold mb-2 group-hover:text-orange-500">
                <Newspaper className="w-6 h-6 text-orange-500" />
                언론사송출
              </h3>
              <p className="text-sm text-gray-500 mb-3">Press Release</p>
              <p className="text-gray-600">주요 언론사를 통해 보도자료를 배포하여 신뢰도를 높이는 서비스입니다.</p>
            </a>

            {/* SNS광고 */}
            <a
              href="/sns-ad"
              className="group block bg-white p-6 border border-gray-200 transition hover:-translate-y-1"
            >
              <h3 className="flex items-center gap-2 text-xl font-bold mb-2 group-hover:text-orange-500">
                <Instagram className="w-6 h-6 text-orange-500" />
                SNS광고
              </h3>
              <p className="text-sm text-gray-500 mb-3">Social Media Advertising</p>
              <p className="text-gray-600">인스타그램, 페이스북 등 SNS 플랫폼을 활용한 타겟 광고 서비스입니다.</p>
            </a>

            {/* CPA광고 */}
            <a
              href="/cpa-ad"
              className="group block bg-white p-6 border border-gray-200 transition hover:-translate-y-1"
            >
              <h3 className="flex items-center gap-2 text-xl font-bold mb-2 group-hover:text-orange-500">
                <Target className="w-6 h-6 text-orange-500" />
                CPA광고
              </h3>
              <p className="text-sm text-gray-500 mb-3">Cost Per Action</p>
              <p className="text-gray-600">실제 전환(구매, 가입 등)이 발생할 때만 비용이 발생하는 성과형 광고입니다.</p>
            </a>
          </div>
        </div>
      </section>

      {/* 함께하는 기업들 섹션 */}
      <section className="py-16 overflow-hidden">
        <div className="text-center mb-12 px-4">
          <h2 className="text-3xl font-bold mb-2">함께하는 기업들</h2>
          <p className="text-gray-600">오렌지향기와 함께 성장하는 파트너사입니다</p>
        </div>

        <div className="relative">
          <div className="flex gap-16 animate-slide">
            {[
              { name: "24번가", src: "/images/24번가.png" },
              { name: "고렌트", src: "/images/고렌트.png" },
              { name: "렌트몰", src: "/images/렌트몰.png" },
              { name: "마음전달", src: "/images/마음전달.png" },
              { name: "이사몰", src: "/images/이사몰.png" },
              { name: "전국이엔지", src: "/images/전국이엔지.png" },
              { name: "전국종합서비스", src: "/images/전국종합서비스.png" },
              { name: "토크뉴스", src: "/images/토크뉴스.png" },
              { name: "청소번가", src: "/images/청소번가.png" },
              { name: "청소몰", src: "/images/청소몰.png" },
              { name: "24번가", src: "/images/24번가.png" },
              { name: "고렌트", src: "/images/고렌트.png" },
              { name: "렌트몰", src: "/images/렌트몰.png" },
              { name: "마음전달", src: "/images/마음전달.png" },
              { name: "이사몰", src: "/images/이사몰.png" },
              { name: "전국이엔지", src: "/images/전국이엔지.png" },
              { name: "전국종합서비스", src: "/images/전국종합서비스.png" },
              { name: "토크뉴스", src: "/images/토크뉴스.png" },
              { name: "청소번가", src: "/images/청소번가.png" },
              { name: "청소몰", src: "/images/청소몰.png" },
            ].map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="flex flex-col items-center flex-shrink-0"
              >
                <img
                  src={company.src}
                  alt={company.name}
                  className="h-32 w-auto object-contain"
                />
                <span className="mt-3 text-base text-gray-700 font-medium">{company.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
