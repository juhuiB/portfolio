export default function Hero() {
  return (
    <section className="py-32 md:py-30 relative overflow-hidden bg-white" aria-labelledby="hero-heading">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* 상단 레이블: 다수의 파견 및 프로젝트 경험 강조 [cite: 2, 47, 218] */}
        <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-bold border border-blue-100">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          실전 적응력이 검증된 UI 엔지니어
        </div>

        {/* 메인 카피: 기획과 실행의 가교 역할 강조 [cite: 41, 42, 77] */}
        <h1 id="hero-heading" className="
          text-5xl md:text-7xl lg:text-8xl
          font-extrabold
          tracking-tight
          leading-[1.1]
          text-neutral-900
        ">
          기획의 의도를 <br />
          <span className="text-blue-600">안정적인 기술</span>로 <br />
          연결합니다.
        </h1>

        {/* 서브 설명: 사용자 흐름 및 구조 설계 역량 [cite: 67, 71, 83] */}
        <p className="
          mt-10
          text-lg md:text-2xl
          text-neutral-600
          max-w-3xl
          leading-relaxed
          font-medium
        ">
          단순한 화면 구현을 넘어 사용자의 판단 흐름을 설계하며, <br className="hidden md:block" />
          다양한 프로젝트 환경에 빠르게 적응하여 최적의 UI 구조를 제안합니다.
        </p>

        {/* 핵심 역량 칩셋: 주희님의 구체적 강점 키워드 [cite: 110, 192, 219, 223] */}
        <div className="mt-12 flex flex-wrap gap-3" aria-label="핵심 역량 키워드">
          {[
            "웹 표준 & 접근성 준수", 
            "컴포넌트 중심 설계", 
            "AI 기반 빠른 문제 해결", 
            "금융·공공 프로젝트 다수 수행"
          ].map((skill) => (
            <span 
              key={skill} 
              className="px-5 py-2.5 bg-neutral-50 rounded-xl text-neutral-800 text-sm md:text-base font-semibold border border-neutral-200 shadow-sm"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* 행동 유도 버튼: 포트폴리오의 다음 단계로 유도 */}
        <div className="mt-14 flex gap-4">
          <a 
            href="#projects" 
            className="px-8 py-4 bg-blue-600 text-white rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
          >
            프로젝트 보기
          </a>
          {/* <a 
            href="#contact" 
            className="px-8 py-4 bg-white text-neutral-900 border border-neutral-300 rounded-lg font-bold text-lg hover:bg-neutral-50 transition-colors"
          >
            문의하기
          </a> */}
        </div>
      </div>

      {/* 배경 그리드 및 효과*/}
      <div className="
        absolute inset-0
        bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)]
        bg-[size:40px_40px]
        [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]
        pointer-events-none
      " />
    </section>
  )
}