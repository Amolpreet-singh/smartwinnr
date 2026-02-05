import { useParams, useNavigate } from "react-router-dom";

const mockEvent = {
  id: "1",
  title: "SmartWinnr Tech Conference 2026",
  date: "2026-03-12",
  time: "10:00 AM – 5:00 PM IST",
  location: "Bengaluru International Convention Centre",
  description:
    "A full‑day deep dive into AI, sales enablement, and digital transformation with hands‑on sessions and expert speakers.",
  category: "Conference",
  price: 4999,
  availableTickets: 34
};

function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // In a real app, fetch event by id here
  const event = { ...mockEvent, id };

  const handleBook = (e) => {
    e.preventDefault();
    // Payment provider (Stripe/PayPal) integration would be triggered here
    alert("Booking flow placeholder – integrate Stripe/PayPal on backend.");
    navigate("/dashboard");
  };

  return (
    <div className="page two-column">
      <section>
        <p className="pill pill-category">{event.category}</p>
        <h1>{event.title}</h1>
        <p className="event-meta-details">
          <span>{event.date}</span> · <span>{event.time}</span>
        </p>
        <p className="event-meta-details">
          <span>{event.location}</span>
        </p>
        <p className="event-long-description">{event.description}</p>
      </section>

      <aside className="booking-card">
        <h2>Book your seat</h2>
        <p className="price-line">
          ₹{event.price} <span>/ ticket</span>
        </p>
        <p className="availability-line">{event.availableTickets} tickets remaining</p>
        <form onSubmit={handleBook} className="booking-form">
          <label className="field-label" htmlFor="tickets">
            Number of tickets
          </label>
          <select id="tickets" required>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>

          <label className="field-label" htmlFor="email">
            Email for confirmation
          </label>
          <input id="email" type="email" placeholder="you@example.com" required />

          <button type="submit" className="primary-btn large full-width">
            Proceed to secure payment
          </button>
          <p className="fine-print">Stripe / PayPal to be integrated on the backend.</p>
        </form>
      </aside>
    </div>
  );
}

export default EventDetailsPage;


