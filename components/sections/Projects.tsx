import { projects } from "@/data/projects";
import FadeInUp from "../animation/FadeInUp";
import Section from "../layout/Section";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";

export default function Projects() {
  return (
    <Section
      id="projects"
      variant="dark"
      index="03"
      aria-labelledby="projects-title"
    >
      <Container>
        <SectionTitle>Projects</SectionTitle>
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-neutral-400 text-lg">
            실무 환경에서 마주한 문제를 기술로 해결하고,{" "}
            <br className="hidden md:block" />
            사용자 경험을 개선한 주요 프로젝트입니다.
          </p>

          <ul className="grid gap-12 mt-5">
            {projects.map((project, index) => (
              <li key={project.id}>
                <FadeInUp delay={index * 150}>
                  <article className="group relative bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all p-8 md:p-12">
                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
                      {/* 왼쪽: 프로젝트 기본 정보 */}
                      <div className="lg:col-span-5 space-y-6">
                        <div>
                          <span className="text-blue-500 font-bold text-sm tracking-widest uppercase">
                            {project.category}
                          </span>
                          <h3 className="text-3xl md:text-4xl font-bold text-white mt-2 group-hover:text-blue-400 transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-neutral-500 text-sm mt-1">
                            {project.period}
                          </p>
                        </div>

                        <p className="text-neutral-300 text-lg leading-relaxed break-keep">
                          {project.description}
                        </p>

                        <div className="pt-4">
                          <h4 className="text-white text-sm font-bold mb-3 uppercase tracking-tighter">
                            My Role & Tech
                          </h4>
                          <p className="text-blue-400 text-sm font-bold mb-4">
                            {project.role}{" "}
                          </p>
                          <ul
                            className="flex flex-wrap gap-2"
                            aria-label="사용 기술"
                          >
                            {project.tech.map((tech) => (
                              <li
                                key={tech}
                                className="text-[11px] font-black bg-neutral-800 text-neutral-300 px-3 py-1.5 rounded-md border border-neutral-700 uppercase tracking-tighter"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* 오른쪽: 주요 수행 업무 상세 */}
                      <div className="lg:col-span-7 bg-neutral-800/30 rounded-2xl p-6 md:p-8 border border-neutral-800">
                        <h4 className="text-white font-bold mb-6 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                          Key Contributions
                        </h4>
                        <ul className="space-y-4">
                          {project.details?.map((detail, idx) => (
                            <li
                              key={idx}
                              className="flex gap-3 text-neutral-400 text-sm md:text-base leading-relaxed"
                            >
                              <span className="text-blue-500 mt-1.5 flex-shrink-0 text-[10px]">
                                ●
                              </span>
                              {detail}
                            </li>
                          ))}
                        </ul>

                        <div className="flex items-center gap-4 mt-10">
                          {project.isPrivate ? (
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-800/50 border border-neutral-700 rounded-lg">
                              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                              <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-tighter">
                                Confidential Project (NDA)
                              </span>
                            </div>
                          ) : (
                            <>
                              {project.github && (
                                <a
                                  href={project.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs font-bold text-white border-b border-white hover:text-blue-400 hover:border-blue-400 transition-all pb-1"
                                >
                                  Source Code
                                </a>
                              )}
                              {project.demo && (
                                <a
                                  href={project.demo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs font-bold text-white border-b border-white hover:text-blue-400 hover:border-blue-400 transition-all pb-1"
                                >
                                  Live Demo
                                </a>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </FadeInUp>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
