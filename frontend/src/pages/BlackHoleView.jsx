const BlackHoleView = () => {
  return (
    <div className="h-full flex flex-col justify-center items-center text-center p-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-pulse text-purple-400">
        🌌 Welcome to the Black Hole!
      </h1>
      <p className="text-lg md:text-xl text-gray-400 max-w-xl">
        You're in Cosmic Mode. Switch to Real Mode to see actual near-Earth asteroids approaching our planet!
      </p>
    </div>
  )
}

export default BlackHoleView
