function AdminDashboardPage() {
  const events = [
    {
      id: "1",
      title: "SmartWinnr Tech Conference 2026",
      date: "2026-03-12",
      capacity: 300,
      sold: 266,
      price: 4999
    },
    {
      id: "2",
      title: "Indie Nights Live Concert",
      date: "2026-02-20",
      capacity: 500,
      sold: 380,
      price: 1499
    }
  ];

  return (
    <div className="page dashboard-page">
      <section>
        <h1>Admin dashboard</h1>
        <p className="page-subtitle">
          Manage event availability, pricing, and booking performance from a single view.
        </p>

        <div className="card">
          <div className="card-header">
            <h2>Events overview</h2>
            <button className="primary-btn small">Create new event</button>
          </div>
          <table className="events-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Tickets</th>
                <th>Price (₹)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id}>
                  <td>{event.title}</td>
                  <td>{event.date}</td>
                  <td>
                    {event.sold}/{event.capacity}
                  </td>
                  <td>{event.price}</td>
                  <td>
                    <button className="ghost-btn small">Edit</button>
                    <button className="secondary-btn small">View bookings</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card muted">
          <h2>Next steps for backend</h2>
          <ul className="bullet-list">
            <li>Connect to MongoDB to create, update, and delete events.</li>
            <li>Secure admin routes with authentication and role‑based access.</li>
            <li>Integrate Stripe/PayPal for payment collection and reconciliation.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboardPage;


