"use client";

export default function FloatingBanner() {
  return (
    <a
      href="tel:070-5050-2719"
      className="fixed right-0 top-1/2 z-50 flex h-[200px] w-[150px] -translate-y-1/2 flex-col items-center justify-center gap-3 rounded-l-lg bg-orange-500 text-white shadow-lg transition-all hover:bg-orange-600 hover:shadow-xl"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-10 w-10"
      >
        <path
          fillRule="evenodd"
          d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
          clipRule="evenodd"
        />
      </svg>
      <span className="text-base font-bold">문의하기</span>
      <span className="text-lg font-semibold">070-5050-2719</span>
    </a>
  );
}
