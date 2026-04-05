"use client"

import dynamic from "next/dynamic"

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then(mod => mod.GitHubCalendar),
  { ssr: false }
)

export default function GithubSection() {
  return (
    <section
      className="py-24 px-6 bg-white"
      aria-labelledby="github-title"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          id="github-title"
          className="text-3xl font-bold mb-12"
        >
          GitHub Activity
        </h2>

        <div
          className="overflow-x-auto"
          role="region"
          aria-label="GitHub 기여도 그래프"
        >
          <GitHubCalendar
            username="juhuiB"
            blockSize={14}
            blockMargin={4}
            fontSize={14}
          />
        </div>
      </div>
    </section>
  )
}