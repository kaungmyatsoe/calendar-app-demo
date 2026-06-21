import { useState } from 'react'
import CalendarHeader from './components/CalendarHeader'
import CalendarGrid from './components/CalendarGrid'

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date())

  function handlePrev() {
    setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() - 1, 1))
  }

  function handleNext() {
    setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() + 1, 1))
  }

  return (
    <div className="calendar-container">
      <CalendarHeader
        currentDate={currentDate}
        onPrev={handlePrev}
        onNext={handleNext}
      />
      <CalendarGrid currentDate={currentDate} />
    </div>
  )
}
