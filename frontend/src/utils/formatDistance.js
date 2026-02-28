export function formatDistanceToMoon(km) {
  const moonDistance = 384400; // km
  const times = (km / moonDistance).toFixed(2);
  return `${times}x Farther than Moon\n\n${Number(km).toLocaleString()} km`;
}
