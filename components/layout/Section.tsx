type SectionProps = {
  id: string
  children: React.ReactNode
  variant?: "default" | "muted" | "dark"
  index?: string
}

export default function Section({
  id,
  children,
  variant = "default",
  index,
}: SectionProps) {
  const variantStyle = {
    default: "bg-white text-black",
    muted: "bg-neutral-50 text-black",
    dark: "bg-black text-white",
  }

  return (
    <section
      id={id}
      className={`
        relative
        py-10
        ${variantStyle[variant]}
      `}
    >
      <div className="max-w-7xl mx-auto px-6 relative">

        {/* 큰 섹션 인덱스 */}
        {index && (
          <div className="
            absolute
            -top-10
            left-6
            text-[120px]
            font-black
            text-neutral-200
            pointer-events-none
            select-none
          ">
            {index}
          </div>
        )}

        {children}
      </div>
    </section>
  )
}