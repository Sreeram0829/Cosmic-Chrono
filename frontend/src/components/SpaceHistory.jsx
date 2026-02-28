import { useEffect, useState } from "react";
import axios from "axios";

export default function SpaceHistory({ selectedDate }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      setError("");
      try {
        const month = selectedDate.getMonth() + 1;
        const day = selectedDate.getDate();

        const response = await axios.get(`https://history.muffinlabs.com/date/${month}/${day}`);
        const data = response?.data?.data?.Events || [];

        const spaceEvents = data.filter(e =>
          e.text.toLowerCase().includes("space") ||
          e.text.toLowerCase().includes("nasa") ||
          e.text.toLowerCase().includes("astronaut") ||
          e.text.toLowerCase().includes("moon") ||
          e.text.toLowerCase().includes("mars")
        );

        setEvents(spaceEvents);
      } catch (err) {
        setError("Failed to fetch history data.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [selectedDate]);

  return (
  <div className="space-history">
    <h2>🕰 Space History for {selectedDate.toLocaleDateString()}</h2>

    {loading ? (
      <p>Loading historical events...</p>
    ) : error ? (
      <p>{error}</p>
    ) : events.length === 0 ? (
      <p>No space-related events found for this day.</p>
    ) : (
      <ul>
        {events.map((e, i) => (
          <li key={i}>
            <strong>{e.year}:</strong> {e.text}
            {" "}
            <a
              href={`https://en.wikipedia.org/wiki/${encodeURIComponent(e.links[0]?.title || "Space_exploration")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              🌐 Read More
            </a>
          </li>
        ))}
      </ul>
    )}
  </div>
);

}
