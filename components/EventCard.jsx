import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <article className="event-card">
      <div className="event-image" aria-hidden="true">
        <span>{event.category}</span>
      </div>
      <div className="event-body">
        <h3>{event.title}</h3>
        <p className="event-meta">
          <span>{event.date}</span> · <span>{event.location}</span>
        </p>
        <p className="event-description">{event.description}</p>
        <div className="event-footer">
          <div>
            <span className="pill pill-availability">
              {event.availableTickets} tickets left
            </span>
            <span className="pill pill-price">₹{event.price}</span>
          </div>
          <Link to={`/events/${event.id}`} className="primary-btn">
            View &amp; Book
          </Link>
        </div>
      </div>
    </article>
  );
}

export default EventCard;


