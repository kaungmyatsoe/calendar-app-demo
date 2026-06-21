const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export default function CalendarHeader({ currentDate, onPrev, onNext }) {
  const month = MONTHS[currentDate.getMonth()]
  const year = currentDate.getFullYear()

  return (
    <div className="calendar-header">
      <button className="nav-btn" onClick={onPrev} aria-label="Previous month">&#8249;</button>
      <h2 className="month-year">{month} {year}</h2>
      <button className="nav-btn" onClick={onNext} aria-label="Next month">&#8250;</button>
    </div>
  )
}
