interface StatItem {
  value: string
  label: string
}

interface StatsSectionProps {
  stats: StatItem[]
}

export const StatsSection = ({ stats }: StatsSectionProps) => {
  return (
    <section className='w-full bg-[#F7F7F8] border-b border-black/6'>
      <div className='max-w-6xl mx-auto px-6 py-16'>
        <div className='grid grid-cols-2 md:grid-cols-3 gap-8'>
          {stats.map((stat) => (
            <div key={stat.label} className='text-center last:odd:col-span-2 md:last:odd:col-span-1'>
              <div className='font-mono text-4xl md:text-5xl font-bold text-[#111111]'>
                {stat.value}
              </div>
              <p className='text-sm text-[#555555] mt-2'>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
