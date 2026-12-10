import React, { useState } from "react";
import { supabase } from "./supabase";

function SeatSelection() {
  const navigate = useNavigate();
  const location = useLocation();

  const data = location.state;

  const [seats, setSeats] = useState(1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!data) {
    return <Navigate to="/book-ticket" replace />;
  }

  const { bus, journey } = data;
  const total = bus.price * seats;

  async function confirmBooking() {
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
    console.error("Supabase error:", err);
    setError(err.message);
    alert("Booking failed: " + err.message);

  } finally {
    setSaving(false);
  }
}

    try {
      const { data: savedBooking, error: saveError } = await supabase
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
        })
        .select()
        .single();

      if (saveError) {
        throw saveError;
      }

      setSuccess("Booking saved successfully!");

      navigate("/confirmation", {
        state: {
          bus,
          journey,
          seats,
          total,
          bookingId: savedBooking.id,
          saved: true
        }
      });

    } catch (err) {
      console.error("Supabase booking error:", err);
      setError(err.message || "Booking failed. Please try again.");
    } finally {
      setSaving(false);
    }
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

        <p>Arrival: {bus.arrival}</p>

        <p>Price per seat: ₹{bus.price}</p>

        <label>Number of Seats</label>

        <select
          value={seats}
          disabled={saving}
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

        {error && (
          <p style={{ color: "red" }}>
            {error}
          </p>
        )}

        {success && (
          <p style={{ color: "green" }}>
            {success}
          </p>
        )}

        <button
          onClick={confirmBooking}
          disabled={saving}
        >
          {saving ? "Saving Booking..." : "Confirm Booking"}
        </button>
      </div>
    </div>
  );
}