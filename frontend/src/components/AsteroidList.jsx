import AsteroidCard from "./AsteroidCard";

export default function AsteroidList({ asteroids, selectedId, setSelectedId, mode }) {
  return (
    <div className="asteroid-list">
      {asteroids.map((asteroid) => (
        <AsteroidCard
          key={asteroid.id}
          asteroid={asteroid}
          mode={mode}
          isSelected={asteroid.id === selectedId}
          onSelect={() => setSelectedId(asteroid.id)}
        />
      ))}
    </div>
  );
}
