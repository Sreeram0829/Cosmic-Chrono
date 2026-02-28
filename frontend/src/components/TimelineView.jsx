import { useEffect, useRef } from 'react';
import * as d3 from 'd3';


export default function TimelineView({ events, asteroids }) {
  const timelineRef = useRef(null);

  useEffect(() => {
    if (!timelineRef.current || (events.length === 0 && asteroids.length === 0)) return;

    d3.select(timelineRef.current).selectAll("*").remove();

    const combinedData = [
      ...events.map(event => ({
        type: 'event',
        year: event.year,
        text: event.text,
        date: new Date(`${event.year}-01-01`)
      })),
      ...asteroids.map(asteroid => ({
        type: 'asteroid',
        year: new Date().getFullYear(),
        text: asteroid.name,
        date: new Date(asteroid.close_approach_data[0].close_approach_date),
        hazardous: asteroid.is_potentially_hazardous_asteroid
      }))
    ].sort((a, b) => a.date - b.date);

    const width = timelineRef.current.clientWidth;
    const height = 200;
    const margin = { top: 20, right: 30, bottom: 30, left: 40 };

    const svg = d3.select(timelineRef.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", [0, 0, width, height]);

    const minDate = d3.min(combinedData, d => d.date);
    const maxDate = d3.max(combinedData, d => d.date);
    const x = d3.scaleTime()
      .domain([minDate, maxDate])
      .range([margin.left, width - margin.right]);

    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x).ticks(5));

    svg.selectAll(".timeline-item")
      .data(combinedData)
      .enter()
      .append("circle")
      .attr("cx", d => x(d.date))
      .attr("cy", height / 2)
      .attr("r", 5)
      .attr("fill", d => {
        if (d.type === 'event') return "#8b5cf6";
        return d.hazardous ? "#ef4444" : "#3b82f6";
      })
      .append("title")
      .text(d => `${d.year}: ${d.text}`);

    svg.append("line")
      .attr("x1", x(new Date()))
      .attr("x2", x(new Date()))
      .attr("y1", margin.top)
      .attr("y2", height - margin.bottom)
      .attr("stroke", "#10b981")
      .attr("stroke-width", 2)
      .attr("stroke-dasharray", "4,4");

    svg.append("text")
      .attr("x", x(new Date()))
      .attr("y", margin.top + 10)
      .attr("text-anchor", "middle")
      .text("Today")
      .style("fill", "#10b981")
      .style("font-size", "12px");

  }, [events, asteroids]);

  return (
    <div className="timeline-container">
      <h3 className="timeline-title">
        Space Timeline
      </h3>
      <div ref={timelineRef} className="timeline-graph"></div>
      <div className="timeline-legend">
        <div className="legend-item">
          <div className="legend-dot event"></div>
          <span>Historical Event</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot asteroid"></div>
          <span>Asteroid</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot hazardous"></div>
          <span>Hazardous</span>
        </div>
      </div>
    </div>
  );
}
