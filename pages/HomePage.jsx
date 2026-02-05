import CalendarFilter from "../components/CalendarFilter.jsx";
import EventCard from "../components/EventCard.jsx";

const mockEvents = [
  {
    id: "1",
    title: "SmartWinnr Tech Conference 2026",
    date: "2026-03-12",
    location: "Bengaluru, India",
    description: "A full‑day conference on AI, sales enablement, and digital transformation.",
    category: "Conference",
    price: 4999,
    availableTickets: 34
  },
  {
    id: "2",
    title: "Indie Nights Live Concert",
    date: "2026-02-20",
    location: "Mumbai, India",
    description: "Experience the best of indie rock with three headline bands.",
    category: "Concert",
    price: 1499,
    availableTickets: 120
  },
  {
    id: "3",
    title: "Productivity & Habit Design Workshop",
    date: "2026-02-28",
    location: "Online",
    description: "Hands‑on workshop on building systems and habits to improve performance.",
    category: "Workshop",
    price: 999,
    availableTickets: 60
  }
];

function HomePage() {
  return (
    <div className="page">
      <section className="hero">
        <div>
          <h1>Discover &amp; Book Experiences That Inspire</h1>
          <p>
            Browse concerts, conferences, and workshops in one place. Secure payments, instant
            confirmations, and smart reminders so you never miss an event.
          </p>
          <div className="hero-actions">
            <a href="#events" className="primary-btn large">
              Explore events
            </a>
            <button className="ghost-btn large">Host an event</button>
          </div>
          <p className="hero-meta">
            Trusted by teams and communities — inspired by platforms like Eventbrite &amp; Ticketmaster.
          </p>
        </div>
      </section>

      <CalendarFilter />

      <section id="events" className="events-grid">
        {mockEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </section>
    </div>
  );
}

export default HomePage;


