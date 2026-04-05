"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="fixed bottom-0 left-0 w-full z-50 py-4 border-t border-neutral-100/50 dark:border-neutral-900/50 bg-white/70 dark:bg-black/70 backdrop-blur-md transition-colors">
      <div className="max-w-6xl mx-auto px-6 flex flex-row justify-between items-center">
        {/* 왼쪽: 간결한 저작권 정보 */}
        <div className="flex items-center gap-4">
          <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest leading-none">
            © {currentYear} BAEK JUHUI.
          </p>
          <span className="hidden md:block text-[10px] font-medium text-neutral-300 dark:text-neutral-700 leading-none">
            Built with React & Tailwind
          </span>
        </div>

        {/* 오른쪽: 퀵 링크 및 상단 이동 */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/your-id"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] font-black text-neutral-400 hover:text-blue-600 transition-colors uppercase tracking-tighter"
          >
            Github
          </a>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-[10px] font-black text-blue-600 dark:text-blue-500 hover:opacity-70 transition-opacity uppercase tracking-tighter"
          >
            <span className="hidden sm:inline">Top</span>
            <span className="text-[14px]">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
