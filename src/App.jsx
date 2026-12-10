
import React, { useState } from "react";
import { supabase } from "./supabase";
import {
  Routes,
  Route,
  Link,
  NavLink,
  useNavigate,
  useLocation,
  Navigate
} from "react-router-dom";
import "./App.css";

// BUS DATA
const busList = [
  {
    id: 1,
    name: "KSRTC Express",
    from: "Bengaluru",
    to: "Chennai",
    type: "AC Sleeper",
    departure: "08:00 AM",
    arrival: "02:00 PM",
    price: 850,
    seatsAvailable: 20
  },
  {
    id: 2,
    name: "Orange Travels",
    from: "Bengaluru",
    to: "Mysuru",
    type: "AC Seater",
    departure: "10:00 AM",
    arrival: "04:30 PM",
    price: 650,
    seatsAvailable: 15
  },
  {
    id: 3,
    name: "VRL Travels",
    from: "Bengaluru",
    to: "Hyderabad",
    type: "Non AC Sleeper",
    departure: "09:00 PM",
    arrival: "05:00 AM",
    price: 750,
    seatsAvailable: 12
  },
  {
    id: 4,
    name: "SRS Travels",
    from: "Mysuru",
    to: "Hyderabad",
    type: "AC Sleeper",
    departure: "07:00 PM",
    arrival: "06:00 AM",
    price: 950,
    seatsAvailable: 18
  },
  {
    id: 5,
    name: "Airavat Club Class",
    from: "Bengaluru",
    to: "Mysuru",
    type: "Volvo Multi-Axle AC",
    departure: "07:30 AM",
    arrival: "10:30 AM",
    price: 450,
    seatsAvailable: 24
  },
  {
    id: 6,
    name: "Rajahamsa Executive",
    from: "Bengaluru",
    to: "Mangaluru",
    type: "Non-AC Sleeper",
    departure: "09:30 PM",
    arrival: "06:00 AM",
    price: 780,
    seatsAvailable: 18
  },
  {
    id: 7,
    name: "Ambari Dream Class",
    from: "Bengaluru",
    to: "Madikeri",
    type: "AC Sleeper",
    departure: "10:15 PM",
    arrival: "05:30 AM",
    price: 690,
    seatsAvailable: 16
  },
  {
    id: 8,
    name: "KSRTC Flybus",
    from: "Bengaluru",
    to: "Udupi",
    type: "Volvo Multi-Axle AC",
    departure: "10:00 PM",
    arrival: "06:30 AM",
    price: 890,
    seatsAvailable: 19
  }
];

// NAVBAR
function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">B</span>
        <span>Bus<span className="brand-highlight">Go</span></span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/book-ticket">Book Ticket</NavLink>
        <NavLink to="/booking">Booking</NavLink>
        <NavLink to="/confirmation">Confirmation</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}

// HOME PAGE
function Home() {
  return (
    <main className="hero">
      <div className="hero-content">
        <span className="eyebrow">YOUR JOURNEY STARTS HERE</span>

        <h1>
          Travel Anywhere,<br />
          <span>Anytime.</span>
        </h1>

        <p>
          Discover convenient bus journeys and book your
          next trip with ease.
        </p>

        <Link to="/book-ticket" className="primary-btn">
          Book Your Ticket <span>→</span>
        </Link>

        <div className="hero-features">
          <div>
            <strong>Easy</strong>
            <small>Booking process</small>
          </div>
          <div>
            <strong>Multiple</strong>
            <small>Travel options</small>
          </div>
          <div>
            <strong>Quick</strong>
            <small>Confirmation</small>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="travel-circle">BUSGO</div>
        <div className="bus-illustration">🚌</div>

        <div className="floating-card">
          <span>✦</span>
          <div>
            <strong>Your next trip</strong>
            <small>Starts with BusGo</small>
          </div>
        </div>
      </div>
    </main>
  );
}

// BOOK TICKET PAGE
function BookTicket() {
  const navigate = useNavigate();

  const [from, setFrom] = useState("Bengaluru");
  const [to, setTo] = useState("Chennai");
  const [date, setDate] = useState("");

  function searchBuses(e) {
    e.preventDefault();

    if (from === to) {
      alert("From and To cities cannot be the same.");
      return;
    }

    if (!date) {
      alert("Please select your journey date.");
      return;
    }

    navigate("/booking", {
      state: { from, to, date }
    });
  }

  return (
    <main className="page-container">
      <div className="page-heading">
        <span className="eyebrow">PLAN YOUR JOURNEY</span>
        <h1>Book Your Ticket</h1>
        <p>Choose your destination and find your journey.</p>
      </div>

      <form className="booking-form" onSubmit={searchBuses}>
        <div className="form-group">
          <label>FROM</label>
          <select
            value={from}
            onChange={e => setFrom(e.target.value)}
          >
            <option>Bengaluru</option>
            <option>Chennai</option>
            <option>Mysuru</option>
            <option>Hyderabad</option>
          </select>
        </div>

        <div className="form-group">
          <label>TO</label>
          <select
            value={to}
            onChange={e => setTo(e.target.value)}
          >
            <option>Chennai</option>
            <option>Bengaluru</option>
            <option>Mysuru</option>
            <option>Hyderabad</option>
          </select>
        </div>

        <div className="form-group">
          <label>JOURNEY DATE</label>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={e => setDate(e.target.value)}
            required
          />
        </div>

        <button className="primary-btn form-button" type="submit">
          Search Buses →
        </button>
      </form>
    </main>
  );
}

// AVAILABLE BUSES PAGE
function Booking() {
  const navigate = useNavigate();
  const location = useLocation();
  const journey = location.state;

  if (!journey) {
    return <Navigate to="/book-ticket" replace />;
  }

  const availableBuses = busList.filter(
    bus =>
      bus.from === journey.from &&
      bus.to === journey.to
  );

  return (
    <main className="page-container">
      <div className="page-heading">
        <span className="eyebrow">AVAILABLE JOURNEYS</span>
        <h1>Choose Your Bus</h1>
        <p>
          {journey.from} → {journey.to} | {journey.date}
        </p>
      </div>

      {availableBuses.length === 0 ? (
        <div className="empty-state">
          <h3>No buses found</h3>
          <p>There are no sample buses available for this route.</p>

          <Link to="/book-ticket" className="primary-btn">
            Search Again
          </Link>
        </div>
      ) : (
        <div className="bus-list">
          {availableBuses.map(bus => (
            <div className="bus-card" key={bus.id}>
              <div className="bus-card-top">
                <div>
                  <span className="bus-icon">🚌</span>
                  <h3>{bus.name}</h3>
                  <span className="bus-type">{bus.type}</span>
                </div>

                <div className="bus-price">
                  <small>Starting from</small>
                  <strong>₹{bus.price}</strong>
                  <small>per seat</small>
                </div>
              </div>

              <div className="journey-times">
                <div>
                  <strong>{bus.departure}</strong>
                  <small>{bus.from}</small>
                </div>

                <span className="journey-line">────────→</span>

                <div>
                  <strong>{bus.arrival}</strong>
                  <small>{bus.to}</small>
                </div>
              </div>

              <div className="bus-card-bottom">
                <span>{bus.seatsAvailable} seats available</span>

                <button
                  className="primary-btn"
                  onClick={() =>
                    navigate("/seat-selection", {
                      state: { bus, journey }
                    })
                  }
                >
                  Select Bus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

// SEAT SELECTION PAGE
function SeatSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const data = location.state;

  const [seats, setSeats] = useState(1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!data) {
    return <Navigate to="/book-ticket" replace />;
  }

  const { bus, journey } = data;
  const total = seats * bus.price;

  async function confirmBooking() {
    if (saving) return;

    if (seats < 1 || seats > bus.seatsAvailable) {
      setError("Please select a valid number of seats.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const { error: saveError } = await supabase
        .from("bookings")
        .insert({
          user_id: null,
          from_city: journey.from,
          to_city: journey.to,
          journey_date: journey.date,
          bus_name: bus.name,
          seats: seats,
          total_amount: total,
          status: "Pending"
        });

      if (saveError) {
        throw saveError;
      }

      navigate("/confirmation", {
        state: {
          bus,
          journey,
          seats,
          total,
          saved: true
        }
      });
    } catch (err) {
      console.error("Booking error:", err);
      setError(err.message || "Booking could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="page-container">
      <div className="page-heading">
        <span className="eyebrow">ALMOST THERE</span>
        <h1>Select Your Seats</h1>
        <p>Review your journey and confirm your booking.</p>
      </div>

      <div className="seat-layout">
        <div className="seat-card">
          <h3>{bus.name}</h3>
          <span className="bus-type">{bus.type}</span>

          <div className="detail-row">
            <span>From</span>
            <strong>{journey.from}</strong>
          </div>

          <div className="detail-row">
            <span>To</span>
            <strong>{journey.to}</strong>
          </div>

          <div className="detail-row">
            <span>Journey date</span>
            <strong>{journey.date}</strong>
          </div>

          <div className="detail-row">
            <span>Departure</span>
            <strong>{bus.departure}</strong>
          </div>

          <div className="detail-row">
            <span>Arrival</span>
            <strong>{bus.arrival}</strong>
          </div>
        </div>

        <div className="seat-card">
          <h3>Booking Summary</h3>

          <div className="form-group">
            <label>NUMBER OF SEATS</label>

            <input
              type="number"
              min="1"
              max={bus.seatsAvailable}
              value={seats}
              onChange={e =>
                setSeats(
                  Math.min(
                    bus.seatsAvailable,
                    Math.max(1, Number(e.target.value) || 1)
                  )
                )
              }
            />
          </div>

          <div className="detail-row">
            <span>Price per seat</span>
            <strong>₹{bus.price}</strong>
          </div>

          <div className="detail-row">
            <span>Number of seats</span>
            <strong>{seats}</strong>
          </div>

          <div className="total-row">
            <span>Total Amount</span>
            <strong>₹{total}</strong>
          </div>

          {error && <p className="error-message">{error}</p>}

          <button
            className="primary-btn full-button"
            onClick={confirmBooking}
            disabled={saving}
          >
            {saving ? "Saving Booking..." : "Confirm Booking"}
          </button>
        </div>
      </div>
    </main>
  );
}

// CONFIRMATION PAGE
function Confirmation() {
  const location = useLocation();
  const booking = location.state;

  if (!booking || !booking.saved) {
    return (
      <main className="page-container">
        <div className="empty-state">
          <h2>No Confirmed Booking Found</h2>
          <p>Please book a ticket to see your confirmation.</p>

          <Link to="/book-ticket" className="primary-btn">
            Book Ticket
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>

        <span className="eyebrow">BOOKING SUCCESSFUL</span>
        <h1>You're All Set!</h1>

        <p>Your booking details have been saved successfully.</p>

        <div className="confirmation-details">
          <div className="detail-row">
            <span>Bus</span>
            <strong>{booking.bus.name}</strong>
          </div>

          <div className="detail-row">
            <span>From</span>
            <strong>{booking.journey.from}</strong>
          </div>

          <div className="detail-row">
            <span>To</span>
            <strong>{booking.journey.to}</strong>
          </div>

          <div className="detail-row">
            <span>Journey date</span>
            <strong>{booking.journey.date}</strong>
          </div>

          <div className="detail-row">
            <span>Seats</span>
            <strong>{booking.seats}</strong>
          </div>

          <div className="total-row">
            <span>Total Amount</span>
            <strong>₹{booking.total}</strong>
          </div>
        </div>

        <Link to="/" className="primary-btn">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

// ABOUT PAGE
function About() {
  return (
    <main className="page-container">
      <div className="about-card">
        <span className="eyebrow">ABOUT US</span>

        <h1>Travel Made Simple</h1>

        <p>
          BusGo is a bus ticket booking demo designed to make
          searching for journeys and saving booking details simple.
        </p>

        <Link to="/book-ticket" className="primary-btn">
          Start Your Journey →
        </Link>
      </div>
    </main>
  );
}

// MAIN APP
function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book-ticket" element={<BookTicket />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/seat-selection" element={<SeatSelection />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <footer className="footer">
        <strong>BusGo</strong>
        <span>Travel Anywhere, Anytime.</span>
      </footer>
    </div>
  );
}

export default App;
