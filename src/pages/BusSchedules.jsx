import { useState } from 'react';
import { Link } from 'react-router-dom';
import { buses, formatDate, formatPrice, formatTime, getTodayDate } from '../data.js';

export default function BusSchedules() {
  const [journeyDate, setJourneyDate] = useState(getTodayDate());
  const [route, setRoute] = useState('all');
  const filteredBuses = buses.filter((bus) => route === 'all' || `${bus.source}-${bus.destination}` === route);

  return (
    <section className="page-section container">
      <div className="page-heading">
        <span className="eyebrow">FIND YOUR RIDE</span>
        <h1>Available bus schedules</h1>
        <p>Choose your route and travel date to see available journeys.</p>
      </div>
      <div className="schedule-filters panel">
        <label className="field">
          <span>Journey date</span>
          <input type="date" value={journeyDate} min={getTodayDate()} onChange={(event) => setJourneyDate(event.target.value)} />
        </label>
        <label className="field">
          <span>Route</span>
          <select value={route} onChange={(event) => setRoute(event.target.value)}>
            <option value="all">All routes</option>
            <option value="Mumbai-Pune">Mumbai → Pune</option>
            <option value="Pune-Nashik">Pune → Nashik</option>
          </select>
        </label>
        <div className="filter-date"><span className="filter-date-icon" aria-hidden="true">▦</span><div><small>TRAVELING ON</small><strong>{formatDate(journeyDate)}</strong></div></div>
      </div>
      <div className="results-heading">
        <h2>{filteredBuses.length} journeys <span>available</span></h2>
        <span>Prices shown per seat</span>
      </div>
      <div className="schedule-list">
        {filteredBuses.map((bus) => (
          <article className="schedule-card" key={bus.id}>
            <div className="schedule-main">
              <div className="bus-identity"><span className="bus-icon" aria-hidden="true">B</span><div><h3>{bus.name}</h3><span>AC · Seater</span></div></div>
              <div className="trip-times">
                <div><strong>{formatTime(bus.departure)}</strong><span>{bus.source}</span></div>
                <div className="trip-duration"><span>3h 30m</span><i /></div>
                <div><strong>{formatTime(bus.arrival)}</strong><span>{bus.destination}</span></div>
              </div>
              <div className="schedule-date"><span>JOURNEY DATE</span><strong>{formatDate(journeyDate)}</strong></div>
              <div className="schedule-price"><span>Starting from</span><strong>{formatPrice(bus.price)}</strong><small>per seat</small></div>
              <Link className="button button-primary select-button" to={`/seats/${bus.id}`} state={{ journeyDate }}>Select Seats <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ))}
        {filteredBuses.length === 0 && <div className="empty-state">No buses are available for this route.</div>}
      </div>
    </section>
  );
}
