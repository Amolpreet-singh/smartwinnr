function CalendarFilter() {
  return (
    <section className="filter-bar">
      <div>
        <label className="field-label" htmlFor="date">
          Date
        </label>
        <input id="date" type="date" />
      </div>
      <div>
        <label className="field-label" htmlFor="category">
          Category
        </label>
        <select id="category">
          <option>All</option>
          <option>Concert</option>
          <option>Conference</option>
          <option>Workshop</option>
        </select>
      </div>
      <div>
        <label className="field-label" htmlFor="location">
          Location
        </label>
        <input id="location" type="text" placeholder="City or venue" />
      </div>
      <button className="secondary-btn">Search</button>
    </section>
  );
}

export default CalendarFilter;


