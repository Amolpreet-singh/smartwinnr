function UserDashboardPage() {
  const upcoming = [
    {
      id: "1",
      title: "SmartWinnr Tech Conference 2026",
      date: "2026-03-12",
      location: "Bengaluru, India",
      status: "Confirmed"
    }
  ];

  return (
    <div className="page dashboard-page">
      <section>
        <h1>My bookings</h1>
        <p className="page-subtitle">
          View upcoming events, tickets, and reminders linked to your account.
        </p>

        <div className="card">
          <h2>Upcoming events</h2>
          {upcoming.length === 0 ? (
            <p>You have no upcoming bookings yet.</p>
          ) : (
            <ul className="list">
              {upcoming.map((item) => (
                <li key={item.id} className="list-row">
                  <div>
                    <p className="list-title">{item.title}</p>
                    <p className="list-subtitle">
                      {item.date} · {item.location}
                    </p>
                  </div>
                  <span className="pill pill-status">{item.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card muted">
          <h2>Notifications & reminders</h2>
          <p>
            Email and SMS reminders will be sent 24 hours before your event. Integrate this with your
            backend notification service.
          </p>
        </div>
      </section>
    </div>
  );
}

export default UserDashboardPage;


