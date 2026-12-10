import React, { useState } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
  Navigate
} from "react-router-dom";
import "./App.css";

// BUS DATA CONFIGURATION
// Stores the details of buses available for booking.
// Each bus contains its route, timings, ticket price,
// bus type, and available seat count.

const busList = [
  {
    id: 1,
    name: "KSRTC Express",
    type: "AC Sleeper",
    from: "Bengaluru",
    to: "Chennai",
    departure: "08:00 AM",
    arrival: "02:00 PM",
    price: 850,
    available: 20
  },
  {
    id: 2,
    name: "Orange Travels",
    type: "AC Seater",
    from: "Bengaluru",
    to: "Chennai",
    departure: "10:00 AM",
    arrival: "04:30 PM",
    price: 650,
    available: 15
  },
  {
    id: 3,
    name: "VRL Travels",
    type: "Non AC Sleeper",
    from: "Bengaluru",
    to: "Chennai",
    departure: "09:00 PM",
    arrival: "05:00 AM",
    price: 750,
    available: 12
  },
  {
    id: 4,
    name: "SRS Travels",
    type: "AC Sleeper",
    from: "Mysuru",
    to: "Hyderabad",
    departure: "07:00 PM",
    arrival: "06:00 AM",
    price: 950,
    available: 18
  },
  {
    id: 5,
    name: "Airavat Club Class",
    type: "Volvo Multi-Axle AC",
    from: "Bengaluru",
    to: "Mysuru",
    departure: "07:30 AM",
    arrival: "10:30 AM",
    price: 450,
    available: 24
  },
  {
    id: 6,
    name: "Rajahamsa Executive",
    type: "Non-AC Sleeper",
    from: "Bengaluru",
    to: "Mangaluru",
    departure: "09:30 PM",
    arrival: "06:00 AM",
    price: 780,
    available: 18
  },
  {
    id: 7,
    name: "Ambari Dream Class",
    type: "AC Sleeper",
    from: "Bengaluru",
    to: "Madikeri",
    departure: "10:15 PM",
    arrival: "05:30 AM",
    price: 690,
    available: 16
  },
  {
    id: 8,
    name: "KSRTC Flybus",
    type: "Volvo Multi-Axle AC",
    from: "Bengaluru",
    to: "Udupi",
    departure: "10:00 PM",
    arrival: "06:30 AM",
    price: 890,
    available: 19
  },
];

// NAVBAR

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">BusGo</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/book-ticket">Book Ticket</Link>
        <Link to="/booking">Booking</Link>
        <Link to="/confirmation">Confirmation</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

// HOME PAGE

function Home() {
  return (
    <div className="hero">
      <div className="hero-content">
        <span className="tagline">
          YOUR JOURNEY STARTS HERE
        </span>

        <h1>
          Travel Anywhere,<br />
          Anytime.
        </h1>

        <p>
          Book your bus tickets easily and travel comfortably.
        </p>

        <Link to="/book-ticket" className="primary-link">
          Book Your Journey
        </Link>
      </div>
    </div>
  );
}

// BOOK TICKET PAGE

function BookTicket() {
  const navigate = useNavigate();

  const [from, setFrom] = useState("Bengaluru");
  const [to, setTo] = useState("Chennai");
  const [date, setDate] = useState("");

  function searchBuses() {
    if (!from || !to || !date) {
      alert("Please enter all travel details!");
      return;
    }

    if (from === to) {
      alert("From and To locations cannot be the same!");
      return;
    }

    navigate("/booking", {
      state: { from, to, date }
    });
  }

  return (
    <div className="page">
      <div className="booking-card">
        <h1>Book Your Ticket</h1>
        <p>Enter your journey details below.</p>

        <label>From</label>
        <select
          value={from}
          onChange={e => setFrom(e.target.value)}
        >
          {[
            "Bengaluru",
            "Chennai",
            "Mysuru",
            "Hyderabad",
            "Mumbai",
            "Coimbatore"
          ].map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>

        <label>To</label>
        <select
          value={to}
          onChange={e => setTo(e.target.value)}
        >
          {[
            "Chennai",
            "Bengaluru",
            "Mysuru",
            "Hyderabad",
            "Mumbai",
            "Coimbatore"
          ].map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>

        <label>Journey Date</label>
        <input
          type="date"
          min={new Date().toLocaleDateString("en-CA")}
          value={date}
          onChange={e => setDate(e.target.value)}
        />

        <button onClick={searchBuses}>
          Search Buses
        </button>
      </div>
    </div>
  );
}

// BOOKING / BUS SCHEDULE PAGE

function BookingSchedule() {
  const navigate = useNavigate();
  const location = useLocation();

  const journey = location.state || {
    from: "Bengaluru",
    to: "Chennai",
    date: new Date().toLocaleDateString("en-CA")
  };

  const availableBuses = busList.filter(
    bus => bus.from === journey.from && bus.to === journey.to
  );

  return (
    <div className="page">
      <h1>Available Bus Schedules</h1>

      <p className="route-info">
        {journey.from} → {journey.to}
        {" | "}
        {journey.date}
      </p>

      {availableBuses.length === 0 ? (
        <div className="booking-card">
          <h2>No buses available</h2>
          <p>Please select another route.</p>
          <Link to="/book-ticket" className="primary-link">
            Search Another Route
          </Link>
        </div>
      ) : (
        availableBuses.map(bus => (
          <div className="bus-card" key={bus.id}>
            <div>
              <h2>{bus.name}</h2>
              <p>{bus.type}</p>
              <p>{bus.available} seats available</p>
            </div>

            <div>
              <h3>{bus.departure}</h3>
              <small>Departure</small>
            </div>

            <div>
              <h3>{bus.arrival}</h3>
              <small>Arrival</small>
            </div>

            <div>
              <h2>₹{bus.price}</h2>
              <small>Per seat</small>
            </div>

            <button
              onClick={() =>
                navigate("/seat-selection", {
                  state: { bus, journey }
                })
              }
            >
              Select Seats
            </button>
          </div>
        ))
      )}
    </div>
  );
}

// SEAT SELECTION PAGE

function SeatSelection() {
  const navigate = useNavigate();
  const location = useLocation();

  const data = location.state;

  const [seats, setSeats] = useState(1);

  if (!data) {
    return <Navigate to="/book-ticket" replace />;
  }

  const { bus, journey } = data;
  const total = bus.price * seats;

  function confirmBooking() {
    navigate("/confirmation", {
      state: {
        bus,
        journey,
        seats,
        total
      }
    });
  }

  return (
    <div className="page">
      <div className="booking-card">
        <h1>Select Your Seats</h1>

        <h2>{bus.name}</h2>
        <p>{bus.type}</p>

        <p>
          Route: {journey.from} → {journey.to}
        </p>

        <p>Journey Date: {journey.date}</p>

        <p>Departure: {bus.departure}</p>

        <p>Price per seat: ₹{bus.price}</p>

        <label>Number of Seats</label>

        <select
          value={seats}
          onChange={e => setSeats(Number(e.target.value))}
        >
          {Array.from(
            { length: Math.min(bus.available, 5) },
            (_, i) => i + 1
          ).map(number => (
            <option key={number} value={number}>
              {number} Seat{number > 1 ? "s" : ""}
            </option>
          ))}
        </select>

        <h2 className="total">
          Total Amount: ₹{total}
        </h2>

        <button onClick={confirmBooking}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

// CONFIRMATION PAGE

function Confirmation() {
  const location = useLocation();
  const booking = location.state;

  if (!booking) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="page">
      <div className="booking-card confirmation">
        <h1>Booking Confirmed!</h1>

        <p>Your demo booking was completed successfully.</p>

        <h2>{booking.bus.name}</h2>

        <p>
          Route: {booking.journey.from} → {booking.journey.to}
        </p>

        <p>Date: {booking.journey.date}</p>

        <p>Seats: {booking.seats}</p>

        <h2>Total Amount: ₹{booking.total}</h2>

        <Link to="/" className="primary-link">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

// ABOUT PAGE

function About() {
  return (
    <div className="page">
      <div className="booking-card">
        <h1>About BusGo</h1>

        <p>
          BusGo is a demo bus ticket booking application.
        </p>

        <p>
          Our goal is to make travel planning simple and convenient.
        </p>
      </div>
    </div>
  );
}

// MAIN APP

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book-ticket" element={<BookTicket />} />
        <Route path="/booking" element={<BookingSchedule />} />
        <Route path="/seat-selection" element={<SeatSelection />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
