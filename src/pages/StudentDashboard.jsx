import { Link } from 'react-router-dom';
import { useEvents } from '../context/EventContext';

export default function StudentDashboard() {
  const { events, registrations } = useEvents();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border shadow-sm">
          <p className="text-sm text-gray-500">Total Upcoming Events</p>
          <p className="text-3xl font-bold text-indigo-600 mt-1">{events.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border shadow-sm">
          <p className="text-sm text-gray-500">My Registrations</p>
          <p className="text-3xl font-bold text-green-600 mt-1">{registrations.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border shadow-sm flex flex-col justify-center">
          <Link to="/events" className="bg-indigo-600 text-white text-center py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
            Explore New Events
          </Link>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl border shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-bold text-lg">Recent Registrations</h2>
          <Link to="/my-registrations" className="text-sm text-indigo-600 hover:underline">
            Manage all →
          </Link>
        </div>
        {registrations.length === 0 ? (
          <p className="text-sm text-gray-500">You have not registered for any events yet.</p>
        ) : (
          <ul className="divide-y text-sm">
            {registrations.slice(0, 5).map((reg) => {
              const ev = events.find((e) => e.id === reg.eventId);
              return (
                <li key={reg.id} className="py-3 flex justify-between">
                  <span className="font-medium">{ev ? ev.title : 'Event Removed'}</span>
                  <span className="text-gray-500">{reg.registeredAt}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}