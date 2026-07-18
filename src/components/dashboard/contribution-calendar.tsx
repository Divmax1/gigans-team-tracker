import { cn } from "@/lib/utils"

interface ContributionCalendarProps {
  data: { date: string; score: number }[]
}

const MONTH_LABELS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const DAY_LABELS = ['S','M','T','W','T','F','S']
const TOTAL_WEEKS = 53

export function ContributionCalendar({ data }: ContributionCalendarProps) {
  // Build score map keyed by local date string "YYYY-MM-DD"
  const scoreMap = new Map(data.map(d => [d.date, d.score]))

  // Build array of TOTAL_WEEKS * 7 date strings, starting from Sunday before (53*7) days ago
  const today = new Date()
  const totalCells = TOTAL_WEEKS * 7
  
  // Align start to the most recent Sunday that gives us totalCells cells ending today
  const todayDow = today.getDay() // 0 = Sun
  const startOffset = totalCells - 1 - todayDow - (TOTAL_WEEKS - 1) * 7 + (7 - 1)
  
  // Simpler: generate flat list of (TOTAL_WEEKS * 7) dates, starting TOTAL_WEEKS * 7 days ago
  // then pad the first few cells if they don't start on Sunday
  const cells: Array<{ dateStr: string; score: number; isCurrentMonth: boolean } | null> = []
  
  // Find the Sunday that begins our calendar
  const endDate = new Date(today)
  // end on the Saturday after today (or today if Saturday)
  const daysUntilEndSat = (6 - today.getDay() + 7) % 7
  endDate.setDate(endDate.getDate() + daysUntilEndSat)
  
  const startDate = new Date(endDate)
  startDate.setDate(startDate.getDate() - (TOTAL_WEEKS * 7 - 1))
  
  // Generate all cells
  const allDates: string[] = []
  for (let i = 0; i < TOTAL_WEEKS * 7; i++) {
    const d = new Date(startDate)
    d.setDate(d.getDate() + i)
    // Use local date to avoid timezone drift
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    allDates.push(`${y}-${m}-${day}`)
  }
  
  // Detect future dates
  const todayStr = (() => {
    const y = today.getFullYear()
    const m = String(today.getMonth() + 1).padStart(2, '0')
    const d = String(today.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  })()

  const getLevel = (score: number, isFuture: boolean) => {
    if (isFuture) return 0
    if (score === 0) return 0
    if (score < 50) return 1
    if (score < 100) return 2
    if (score < 200) return 3
    return 4
  }

  const levelColors = [
    'bg-muted/40 hover:bg-muted/60',
    'bg-primary/20 hover:bg-primary/30',
    'bg-primary/40 hover:bg-primary/50',
    'bg-primary/70 hover:bg-primary/80',
    'bg-primary hover:bg-primary/90',
  ]

  // Extract month label positions
  const monthPositions: { label: string; weekIdx: number }[] = []
  let lastMonth = -1
  for (let w = 0; w < TOTAL_WEEKS; w++) {
    const dateStr = allDates[w * 7]
    const month = parseInt(dateStr.split('-')[1]) - 1
    if (month !== lastMonth) {
      monthPositions.push({ label: MONTH_LABELS[month], weekIdx: w })
      lastMonth = month
    }
  }

  return (
    <div className="space-y-2 w-full overflow-x-auto">
      {/* Month labels */}
      <div className="flex gap-1 pl-8">
        {Array.from({ length: TOTAL_WEEKS }).map((_, w) => {
          const pos = monthPositions.find(mp => mp.weekIdx === w)
          return (
            <div key={`month-${w}`} className="w-3 shrink-0 text-[10px] text-muted-foreground font-medium leading-none">
              {pos ? pos.label : ''}
            </div>
          )
        })}
      </div>

      {/* Grid with day labels */}
      <div className="flex gap-1">
        {/* Day labels */}
        <div className="flex flex-col gap-1 pr-1">
          {DAY_LABELS.map((label, i) => (
            <div key={`day-${i}`} className="h-3 w-5 flex items-center justify-end">
              {i % 2 === 1 && (
                <span className="text-[10px] text-muted-foreground font-medium leading-none">{label}</span>
              )}
            </div>
          ))}
        </div>

        {/* Week columns */}
        {Array.from({ length: TOTAL_WEEKS }).map((_, w) => (
          <div key={`week-${w}`} className="flex flex-col gap-1">
            {Array.from({ length: 7 }).map((_, d) => {
              const cellIndex = w * 7 + d
              const dateStr = allDates[cellIndex]
              const isFuture = dateStr > todayStr
              const score = scoreMap.get(dateStr) ?? 0
              const level = getLevel(score, isFuture)

              return (
                <div
                  key={`cell-${w}-${d}`}
                  title={isFuture ? '' : `${dateStr}: ${score} pts`}
                  className={cn(
                    'w-3 h-3 rounded-[3px] transition-colors duration-150',
                    isFuture ? 'opacity-0' : levelColors[level]
                  )}
                />
              )
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-1.5 pt-1">
        <span className="text-[10px] text-muted-foreground">Less</span>
        {levelColors.map((cls, i) => (
          <div key={`legend-${i}`} className={cn('w-3 h-3 rounded-[3px]', cls.split(' ')[0])} />
        ))}
        <span className="text-[10px] text-muted-foreground">More</span>
      </div>
    </div>
  )
}
