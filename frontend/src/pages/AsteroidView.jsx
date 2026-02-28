import { useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import useAsteroidData from '../hooks/useAsteroidData'
import AsteroidCard from '../components/AsteroidCard'

const AsteroidView = () => {
  const [date, setDate] = useState(new Date())
  const { asteroid, loading, error } = useAsteroidData(date)

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col items-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center">☄️ Asteroid Watch</h2>
        <p className="text-gray-400 text-center max-w-md">
          Select a date to explore asteroids that passed near Earth.
        </p>

        <DatePicker
          selected={date}
          onChange={(d) => setDate(d)}
          className="px-4 py-2 bg-cosmic-secondary text-white rounded-md focus:outline-none"
        />
      </div>

      {loading && (
        <div className="text-center text-purple-300 animate-pulse text-xl">Loading asteroid data...</div>
      )}

      {error && (
        <div className="text-center text-red-400 text-lg">{error}</div>
      )}

      {asteroid && <AsteroidCard asteroid={asteroid} />}
    </div>
  )
}

export default AsteroidView
