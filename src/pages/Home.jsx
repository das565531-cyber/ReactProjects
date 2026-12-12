import { Link } from 'react-router-dom';
import { useEvents } from '../context/EventContext';

export default function Home() {
  const { events } = useEvents();

  return (
    <div className="space-y-10">
      <section className="bg-indigo-50 rounded-2xl p-8 md:p-12 text-center border border-indigo-100">
        <h1 className="text-3xl md:text-4xl font-bold text-indigo-900">
          Campus Event Management System
        </h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Discover upcoming college workshops, hackathons, and cultural fests. Register in seconds and track all your events in one place.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link to="/events" className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-indigo-700">
            Browse Events
          </Link>
          <Link to="/admin" className="bg-white text-indigo-700 border border-indigo-300 px-6 py-2.5 rounded-lg font-medium hover:bg-indigo-50">
            Admin Panel
          </Link>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Featured Upcoming Events</h2>
          <Link to="/events" className="text-indigo-600 text-sm font-medium hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((ev) => (
            <div key={ev.id} className="bg-white p-5 rounded-xl shadow-sm border flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full">
                  {ev.category}
                </span>
                <h3 className="mt-3 font-bold text-lg text-gray-900">{ev.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{ev.date} • {ev.venue}</p>
              </div>
              <Link
                to={`/events/${ev.id}`}
                className="mt-4 inline-block text-center bg-gray-900 text-white py-2 rounded-lg text-sm hover:bg-gray-800"
              >
                View Details & Register
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}