"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [activeSection, setActiveSection] = useState("about");

  const navItems = [
    { name: "About", href: "#about", label: "자기소개 및 개요" },
    { name: "Projects", href: "#projects", label: "수행 프로젝트" },
    {
      name: "Skills",
      href: "#skills",
      label: "기술 스택 및 능력",
    },
    { name: "Contact", href: "#contact", label: "연락처" }, // Contact 추가
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px", // 화면 중앙 부근에 왔을 때 활성화
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    navItems.forEach((item) => {
      const element = document.querySelector(item.href);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // 부드러운 스크롤 함수
  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    elem?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 z-50 transition-colors">
      <nav
        className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center"
        aria-label="주요 메뉴"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-md"
        >
          본문 바로가기
        </a>

        <div className="text-xl font-black tracking-tighter text-neutral-900 dark:text-white">
          BAEK JUHUI<span className="text-blue-600">.</span>
        </div>

        <div className="flex items-center gap-8">
          <ul className="hidden md:flex gap-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <li key={item.name} className="relative">
                  <a
                    href={item.href}
                    onClick={(e) => handleScroll(e, item.href)}
                    aria-label={item.label}
                    className={`text-sm font-bold transition-colors uppercase tracking-widest ${
                      isActive
                        ? "text-blue-600 dark:text-blue-500"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-blue-600"
                    }`}
                  >
                    {item.name}
                  </a>
                  {/* 액티브 상태일 때 하단 바 표시 */}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600 animate-in fade-in slide-in-from-bottom-1 duration-300" />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
