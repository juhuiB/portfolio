export default function SectionTitle({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-16">
      {children}
    </h2>
  )
}