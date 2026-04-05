import Section from "../layout/Section";
import Container from "../layout/Container";

export default function Contact() {
  const contactInfo = {
    email: "juhuiyang@naver.com",
    phone: "010-2763-7350",
    phoneLink: "01027637350",
  };

  return (
    <Section id="contact" variant="muted" index="05">
      <Container>
        <div className="max-w-4xl mx-auto">
          <header className="mb-16">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-neutral-900 dark:text-white mb-6 uppercase leading-[1.1]">
              Let&apos;s build <br />
              <span className="text-blue-600">Something Stable</span> Together.
            </h2>
            <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed break-keep">
              다양한 프로젝트 환경에서 쌓은{" "}
              <strong className="text-neutral-900 dark:text-white font-bold">
                빠른 적응력과 유연한 소통 능력
              </strong>
              으로 <br className="hidden md:block" />
              귀사의 서비스에 안정적인 기술력을 더할 준비가 되어 있습니다.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-12 items-stretch">
            {/* 왼쪽: 연락처 리스트 */}
            <div className="flex flex-col justify-center space-y-8">
              <div className="group">
                <h3 className="text-xs font-black text-neutral-400 uppercase tracking-[0.2em] mb-3">
                  Email
                </h3>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white hover:text-blue-600 transition-colors underline underline-offset-8 decoration-1 decoration-neutral-300 hover:decoration-blue-600"
                >
                  {contactInfo.email}
                </a>
              </div>

              <div className="group">
                <h3 className="text-xs font-black text-neutral-400 uppercase tracking-[0.2em] mb-3">
                  Phone
                </h3>
                <a
                  href={`tel:${contactInfo.phoneLink}`}
                  className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white hover:text-blue-600 transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </div>
            </div>

            {/* 오른쪽: 제안 문구 박스 */}
            <div className="relative p-8 md:p-10 bg-white dark:bg-neutral-900/50 rounded-3xl overflow-hidden border-l-4 border-blue-600 shadow-sm flex flex-col justify-center">
              {/* 배경 장식 따옴표 */}
              <span className="absolute -right-4 -bottom-8 text-[12rem] font-black text-neutral-100 dark:text-white/5 select-none pointer-events-none">
                ”
              </span>

              <div className="relative z-10">
                <p className="text-base md:text-lg font-bold text-neutral-800 dark:text-neutral-200 leading-relaxed mb-6 break-keep">
                  기획의 의도를 기술로 잇는 과정에 대해 <br />
                  더 자세한 이야기가 궁금하시다면{" "}
                  <br className="hidden lg:block" />
                  언제든 연락주세요.
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {["빠른 적응력", "안정적인 구현", "원활한 소통"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-black text-blue-600/70 uppercase tracking-widest"
                      >
                        # {tag}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
