## Event Booking System (MERN-ready Frontend)

This project is a modern, responsive **Event Booking System** UI built with React and Vite.  
Users can browse events, view details, and start a booking flow; admins can see and manage events.  
You can later connect this frontend to a Node/Express + MongoDB backend with Stripe/PayPal.

### Tech Stack
- **Frontend**: React 18, Vite, React Router
- **Backend (to add)**: Node.js, Express.js, MongoDB
- **Payments (to add)**: Stripe / PayPal

### Available Pages
- **Home**: Event listing with hero section and filters
- **Event Details**: Event info + booking sidebar (tickets, email, payment CTA)
- **Login / Register**: Authentication forms (ready to hook into backend)
- **User Dashboard**: Upcoming bookings & reminder info
- **Admin Dashboard**: Event overview table with capacity, tickets sold, price

### Getting Started
1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```

3. **Open the app in your browser**
   - Default Vite URL: `http://localhost:5173/`
   - If the terminal shows a different port, open the URL it prints (e.g. `http://localhost:5174/`).

### Project Structure (Frontend)
- `index.html` – Vite entry HTML
- `src/main.jsx` – React root, router setup
- `src/App.jsx` – Route definitions
- `src/components/*` – Shared UI components (layout, event cards, filters)
- `src/pages/*` – Page-level components (home, details, auth, dashboards)
- `src/styles.css` – Global styles and layout

### Next Steps (Backend Integration)
- Implement REST APIs in Express for events, bookings, auth, and notifications.
- Connect to MongoDB for persistent storage.
- Protect routes with authentication and roles (user vs admin).
- Integrate Stripe/PayPal in the booking flow for real payments.


