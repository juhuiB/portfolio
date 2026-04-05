import Section from "../layout/Section";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";

// 주희님의 실무 철학(Approach)과 기술(Tech)을 결합한 데이터 구조
const skillLayers = [
  {
    title: "PLANNING PERSPECTIVE",
    description:
      "사용자 판단 흐름을 분석하여 정보의 우선순위와 맥락을 설계합니다.",
    items: [
      "사용자 행동 중심 설계",
      "정보 구조화(IA)",
      "비즈니스 로직 분석",
      "UI 기획 보완",
    ],
    tech: ["Figma", "Zeplin", "Adobe XD"],
  },
  {
    title: "UI & PUBLISHING FOUNDATION",
    description:
      "웹 표준과 접근성을 준수하며 유지보수가 용이한 마크업 구조를 설계합니다.",
    items: [
      "시맨틱 마크업",
      "웹 표준 & 접근성 지침 준수",
      "반응형 아키텍처",
      "SCSS/Tailwind CSS",
    ],
    tech: ["HTML5", "CSS3", "SCSS", "Tailwind CSS"],
  },
  {
    title: "FRONTEND ENGINEERING",
    description:
      "컴포넌트 단위의 재사용성을 극대화하고 AI 툴을 활용해 기술 변화에 빠르게 대응합니다.",
    items: [
      "Vue 3 / Vue 2",
      "React",
      "TypeScript",
      "공통 컴포넌트 라이브러리 구축",
    ],
    tech: ["Vue.js", "React", "TypeScript", "JavaScript(ES6+)", "jQuery"],
  },
];

export default function Skills() {
  return (
    <Section id="skills" index="04" variant="muted">
      <Container>
        <SectionTitle>APPROACH & SKILLS</SectionTitle>

        <div className="grid gap-12 mt-16">
          {skillLayers.map((layer, idx) => (
            <div
              key={layer.title}
              className="group relative grid md:grid-cols-12 gap-8 p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 hover:shadow-2xl transition-all duration-500"
            >
              {/* 왼쪽: 개념 및 접근 방식 설명 */}
              <div className="md:col-span-5 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-black">
                    0{idx + 1}
                  </span>
                  <h3 className="font-black text-2xl tracking-tighter uppercase text-neutral-900 dark:text-white">
                    {layer.title}
                  </h3>
                </div>
                <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed break-keep">
                  {layer.description}
                </p>
              </div>

              {/* 오른쪽: 구체적 항목 및 기술 스택 */}
              <div className="md:col-span-7 space-y-6">
                <ul className="flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm font-bold text-neutral-800 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-800 px-4 py-2 rounded-xl"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-neutral-50 dark:border-neutral-800">
                  <div className="flex flex-wrap gap-4 text-xs font-black text-blue-600/50 uppercase tracking-widest">
                    {layer.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI 활용 능력 강조  */}
        <div className="mt-20 p-8 rounded-3xl bg-blue-600 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl shadow-blue-200 dark:shadow-none">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-2xl font-black">
              AI 기반의 스마트한 문제 해결
            </h4>
            <p className="opacity-90 font-medium">
              최신 AI 도구를 실무에 적극 도입하여, 생소한 기술 스택이나
              <br className="hidden lg:block" />
              복잡한 라이브러리도 핵심을 빠르게 파악해 현장에 즉시 적용합니다.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 relative z-10">
            <span className="px-5 py-2.5 bg-white/20 rounded-2xl font-black text-sm backdrop-blur-md border border-white/10 shadow-lg">
              효율적인 AI 협업
            </span>
            <span className="px-5 py-2.5 bg-white/20 rounded-2xl font-black text-sm backdrop-blur-md border border-white/10 shadow-lg">
              빠른 기술 습득
            </span>
            <span className="px-5 py-2.5 bg-white/20 rounded-2xl font-black text-sm backdrop-blur-md border border-white/10 shadow-lg">
              실무 적응력 100%
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
