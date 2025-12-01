import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo/orange-smell.svg"
            alt="Orange Smell"
            width={40}
            height={40}
          />
          <span className="text-xl font-bold">오렌지향기</span>
        </Link>
        <nav className="flex flex-1 items-center justify-center gap-10">
          <Link href="/search-ad" className="text-base font-semibold hover:text-orange-500">
            검색광고
          </Link>
          <Link href="/banner-ad" className="text-base font-semibold hover:text-orange-500">
            배너광고
          </Link>
          <Link href="/viral-ad" className="text-base font-semibold hover:text-orange-500">
            바이럴광고
          </Link>
          <Link href="/press" className="text-base font-semibold hover:text-orange-500">
            언론사송출
          </Link>
          <Link href="/sns-ad" className="text-base font-semibold hover:text-orange-500">
            SNS광고
          </Link>
          <Link href="/cpa-ad" className="text-base font-semibold hover:text-orange-500">
            CPA광고
          </Link>
        </nav>
      </div>
    </header>
  );
}
