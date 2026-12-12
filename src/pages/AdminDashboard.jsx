import { useState } from 'react';
import { useEvents } from '../context/EventContext';

const EMPTY_FORM = {
  title: '',
  category: 'Technical',
  date: '',
  time: '',
  venue: '',
  seats: 100,
  description: '',
};

export default function AdminDashboard() {
  const { events, addEvent, updateEvent, deleteEvent } = useEvents();
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateEvent(editingId, form);
      setEditingId(null);
    } else {
      addEvent(form);
    }
    setForm(EMPTY_FORM);
  };

  const handleEdit = (ev) => {
    setEditingId(ev.id);
    setForm({
      title: ev.title,
      category: ev.category,
      date: ev.date,
      time: ev.time,
      venue: ev.venue,
      seats: ev.seats,
      description: ev.description,
    });
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>

      {/* Add / Edit Event Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
        <h2 className="text-lg font-bold">{editingId ? 'Edit Event' : 'Create New Event'}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            required
            placeholder="Event Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="Technical">Technical</option>
            <option value="Cultural">Cultural</option>
            <option value="Workshop">Workshop</option>
            <option value="Sports">Sports</option>
          </select>
          <input
            required
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Time (e.g., 10:00 AM)"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Venue"
            value={form.venue}
            onChange={(e) => setForm({ ...form, venue: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            required
            type="number"
            placeholder="Total Seats"
            value={form.seats}
            onChange={(e) => setForm({ ...form, seats: Number(e.target.value) })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <textarea
          required
          rows="3"
          placeholder="Event Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />
        <div className="flex gap-3">
          <button type="submit" className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
            {editingId ? 'Update Event' : 'Add Event'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }}
              className="bg-gray-200 text-gray-800 px-5 py-2 rounded-lg text-sm font-medium"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Manage Events Table */}
      <div className="bg-white rounded-xl border shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Date</th>
              <th className="p-4">Venue</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {events.map((ev) => (
              <tr key={ev.id}>
                <td className="p-4 font-medium">{ev.title}</td>
                <td className="p-4">{ev.category}</td>
                <td className="p-4">{ev.date}</td>
                <td className="p-4">{ev.venue}</td>
                <td className="p-4 text-right space-x-2">
                  <button onClick={() => handleEdit(ev)} className="text-indigo-600 hover:underline">
                    Edit
                  </button>
                  <button onClick={() => deleteEvent(ev.id)} className="text-red-600 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}