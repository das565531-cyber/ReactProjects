import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '../context/EventContext';

export default function AllEvents() {
  const { events } = useEvents();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Technical', 'Cultural', 'Workshop', 'Sports'];

  const filtered = events.filter((ev) => {
    const matchesSearch =
      ev.title.toLowerCase().includes(search.toLowerCase()) ||
      ev.venue.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || ev.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">All Upcoming Events</h1>

      {/* Search and Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by event name or venue..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-lg px-4 py-2 text-sm bg-white"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-gray-500 text-center py-10">No matching events found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ev) => (
            <div key={ev.id} className="bg-white p-5 rounded-xl shadow-sm border flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full">
                  {ev.category}
                </span>
                <h2 className="mt-3 font-bold text-lg">{ev.title}</h2>
                <p className="text-sm text-gray-600 mt-1">{ev.description}</p>
                <p className="text-xs text-gray-500 mt-3">{ev.date} at {ev.time} • {ev.venue}</p>
              </div>
              <Link
                to={`/events/${ev.id}`}
                className="mt-4 text-center bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}