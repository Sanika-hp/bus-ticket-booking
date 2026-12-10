import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { buses, formatDate, formatPrice, getTodayDate } from '../data.js';
import { getErrorMessage, getSupabaseClient } from '../supabase.js';

const seatNumbers = Array.from({ length: 40 }, (_, index) => String(index + 1));

export default function SeatSelection() {
  const { busId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const bus = buses.find((item) => item.id === busId);
  const journeyDate = location.state?.journeyDate || getTodayDate();
  const [bookedSeats, setBookedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!bus) return;
    let active = true;
    async function loadBookedSeats() {
      setLoading(true);
      setError('');
      try {
        const { data, error: queryError } = await getSupabaseClient()
          .from('booked_seats')
          .select('seat_number')
          .eq('bus_key', bus.id)
          .eq('journey_date', journeyDate);
        if (queryError) throw queryError;
        if (active) setBookedSeats((data || []).map((seat) => seat.seat_number));
      } catch (requestError) {
        if (active) setError(getErrorMessage(requestError));
      } finally {
        if (active) setLoading(false);
      }
    }
    loadBookedSeats();
    return () => { active = false; };
  }, [bus, journeyDate]);

  const totalPrice = useMemo(() => selectedSeats.length * (bus?.price || 0), [selectedSeats.length, bus]);

  if (!bus) {
    return <section className="container page-section"><div className="empty-state">This bus schedule could not be found.<p><Link to="/schedules">Browse bus schedules</Link></p></div></section>;
  }

  function toggleSeat(seat) {
    if (bookedSeats.includes(seat)) return;
    setSelectedSeats((current) => current.includes(seat) ? current.filter((item) => item !== seat) : [...current, seat]);
  }

  function continueToBooking() {
    navigate('/booking', { state: { bus, journeyDate, selectedSeats, totalPrice } });
  }

  return (
    <section className="page-section container">
      <div className="page-heading">
        <span className="eyebrow">CHOOSE YOUR SEATS</span>
        <h1>Select your seats</h1>
        <p>{bus.name} · {bus.source} to {bus.destination} · {formatDate(journeyDate)}</p>
      </div>
      <div className="seat-layout">
        <div className="seat-panel panel">
          <div className="seat-legend">
            <span><i className="legend-seat available-seat" />Available</span>
            <span><i className="legend-seat selected-seat" />Selected</span>
            <span><i className="legend-seat booked-seat" />Booked</span>
          </div>
          <div className="bus-cabin">
            <div className="driver-area"><span>FRONT</span><span className="steering-wheel" aria-hidden="true">◎</span></div>
            {loading ? <div className="loading-state">Checking seat availability…</div> : error ? (
              <div className="inline-error" role="alert">{error}</div>
            ) : (
              <div className="seat-grid" aria-label="Bus seat layout">
                {Array.from({ length: 10 }, (_, row) => (
                  <div className="seat-row" key={row}>
                    {seatNumbers.slice(row * 4, row * 4 + 4).map((seat, index) => {
                      const booked = bookedSeats.includes(seat);
                      const selected = selectedSeats.includes(seat);
                      return (
                        <button
                          className={`seat ${booked ? 'seat-booked' : selected ? 'seat-selected' : 'seat-available'} ${index === 2 ? 'aisle-gap' : ''}`}
                          type="button"
                          key={seat}
                          aria-label={`Seat ${seat}${booked ? ', booked' : selected ? ', selected' : ', available'}`}
                          aria-pressed={selected}
                          disabled={booked}
                          onClick={() => toggleSeat(seat)}
                        >
                          {seat}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <aside className="selection-summary panel">
          <span className="summary-label">YOUR JOURNEY</span>
          <h2>{bus.source} <span>→</span> {bus.destination}</h2>
          <p>{bus.name}<br />{formatDate(journeyDate)}</p>
          <div className="summary-divider" />
          <div className="summary-row"><span>Selected seats</span><strong>{selectedSeats.length}</strong></div>
          <div className="selected-seat-list">{selectedSeats.length ? selectedSeats.map((seat) => <span key={seat}>{seat}</span>).join(', ') : 'Choose seats from the layout'}</div>
          <div className="summary-total"><span>Total price</span><strong>{formatPrice(totalPrice)}</strong></div>
          <button className="button button-primary button-full" type="button" disabled={loading || Boolean(error) || selectedSeats.length === 0} onClick={continueToBooking}>
            Continue to booking <span aria-hidden="true">→</span>
          </button>
          <span className="secure-note">Your seats are confirmed when booking succeeds.</span>
        </aside>
      </div>
    </section>
  );
}
