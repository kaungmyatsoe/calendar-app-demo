export default function CalendarDay({ day, currentMonth, today }) {
  const isOtherMonth = day.getMonth() !== currentMonth
  const isToday =
    day.getDate() === today.getDate() &&
    day.getMonth() === today.getMonth() &&
    day.getFullYear() === today.getFullYear()

  const classes = [
    'calendar-day',
    isOtherMonth ? 'other-month' : '',
    isToday ? 'today' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      <span className="day-number">{day.getDate()}</span>
    </div>
  )
}
