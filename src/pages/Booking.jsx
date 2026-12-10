import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { formatDate, formatPrice } from '../data.js';
import { getErrorMessage, getSupabaseClient } from '../supabase.js';

export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const journey = location.state;
  const [passengerName, setPassengerName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!journey?.bus || !journey?.journeyDate || !journey?.selectedSeats?.length) {
    return (
      <section className="container page-section">
        <div className="empty-state">
          <h1>No trip selected yet</h1>
          <p>Select a bus and seats before continuing to booking.</p>
          <Link className="button button-primary" to="/schedules">Browse bus schedules</Link>
        </div>
      </section>
    );
  }

  const { bus, journeyDate, selectedSeats, totalPrice } = journey;

  async function submitBooking(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const { error: bookingError } = await getSupabaseClient().rpc('create_bus_booking', {
        p_passenger_name: passengerName.trim(),
        p_bus_key: bus.id,
        p_bus_name: bus.name,
        p_source: bus.source,
        p_destination: bus.destination,
        p_journey_date: journeyDate,
        p_selected_seats: selectedSeats,
        p_total_price: totalPrice,
      });
      if (bookingError) throw bookingError;
      setSuccess(true);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <section className="container page-section">
        <div className="success-card panel">
          <div className="success-icon" aria-hidden="true">✓</div>
          <span className="eyebrow">BOOKING CONFIRMED</span>
          <h1>Ticket booked successfully</h1>
          <p>Your seats are reserved. Have a wonderful journey!</p>
          <div className="success-details">
            <span>Passenger<strong>{passengerName.trim()}</strong></span>
            <span>Journey<strong>{bus.source} → {bus.destination}</strong></span>
            <span>Date<strong>{formatDate(journeyDate)}</strong></span>
            <span>Seats<strong>{selectedSeats.join(', ')}</strong></span>
            <span>Total paid<strong>{formatPrice(totalPrice)}</strong></span>
          </div>
          <button className="button button-primary" type="button" onClick={() => navigate('/schedules')}>Browse more schedules</button>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section container">
      <div className="page-heading">
        <span className="eyebrow">ALMOST THERE</span>
        <h1>Complete your booking</h1>
        <p>Add your name and review your journey details.</p>
      </div>
      <div className="booking-layout">
        <form className="booking-form panel" onSubmit={submitBooking}>
          <h2>Passenger details</h2>
          <label className="field">
            <span>Passenger name</span>
            <input
              autoComplete="name"
              maxLength={100}
              required
              value={passengerName}
              onChange={(event) => setPassengerName(event.target.value)}
              placeholder="Enter your full name"
            />
          </label>
          {error && <div className="inline-error" role="alert">{error}</div>}
          <button className="button button-primary button-full" type="submit" disabled={submitting || !passengerName.trim()}>
            {submitting ? 'Booking your ticket…' : 'Book Ticket'}
          </button>
          <span className="secure-note">Your seats will be reserved once your booking is confirmed.</span>
        </form>
        <aside className="journey-card panel">
          <span className="summary-label">BOOKING SUMMARY</span>
          <div className="journey-route"><span>{bus.source}</span><i /><span>{bus.destination}</span></div>
          <h2>{bus.name}</h2>
          <div className="booking-detail"><span>Journey date</span><strong>{formatDate(journeyDate)}</strong></div>
          <div className="booking-detail"><span>Selected seats</span><strong>{selectedSeats.join(', ')}</strong></div>
          <div className="booking-total"><span>Total ticket price</span><strong>{formatPrice(totalPrice)}</strong></div>
        </aside>
      </div>
    </section>
  );
}
