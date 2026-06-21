import CalendarDay from './CalendarDay'

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function buildDayGrid(date) {
  const year = date.getFullYear()
  const month = date.getMonth()

  const firstDay = new Date(year, month, 1)
  const startOffset = firstDay.getDay() // 0=Sun … 6=Sat

  const days = []
  for (let i = 0; i < 42; i++) {
    const d = new Date(year, month, 1 - startOffset + i)
    days.push(d)
  }
  return days
}

export default function CalendarGrid({ currentDate }) {
  const days = buildDayGrid(currentDate)
  const today = new Date()

  return (
    <div className="calendar-grid-wrapper">
      <div className="calendar-grid">
        {DAY_LABELS.map(label => (
          <div key={label} className="day-label">{label}</div>
        ))}
        {days.map((day, idx) => (
          <CalendarDay
            key={idx}
            day={day}
            currentMonth={currentDate.getMonth()}
            today={today}
          />
        ))}
      </div>
    </div>
  )
}
