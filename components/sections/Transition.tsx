import Section from "../layout/Section";
import Container from "../layout/Container";

export default function Transition() {
  return (
    <Section
      id="transition"
      variant="dark"
    >
      <Container>
        {/* 장식용 배경 텍스트: 정밀함과 설계를 상징 */}
        <div className="absolute -top-24 -left-10 text-[12rem] font-black text-white/[0.5] select-none pointer-events-none hidden lg:block">
          STRUCTURE
        </div>

        <div className="max-w-4xl relative z-10">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-[1.1]">
            단순한 UI 구현을 넘어, <br />
            <span className="text-blue-500">지속 가능한 시스템</span>을
            설계합니다.
          </h2>

          <div className="mt-12 grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-xl md:text-2xl text-neutral-400 leading-relaxed font-medium break-keep">
                퍼블리싱 기반의 정밀한 마크업 감각을 유지하면서, <br />
                대규모 서비스에서도 유연하게 작동하는{" "}
                <br className="hidden md:block" />
                컴포넌트 아키텍처로 역량을 확장하고 있습니다.
              </p>
            </div>

            <div className="pt-2">
              <ul className="space-y-4 text-neutral-500 font-bold tracking-tight">
                <li className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-blue-500"></span>
                  사용자 행동 흐름 기반의 화면 구조 설계
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-blue-500"></span>
                  유지보수 리스크를 낮추는 마크업 최적화
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-blue-500"></span>
                  기획 의도를 보완하는 기술적 제안
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 하단 장식 선 */}
        <div className="mt-24 w-full h-[1px] bg-gradient-to-right from-blue-500/50 to-transparent"></div>
      </Container>
    </Section>
  );
}
