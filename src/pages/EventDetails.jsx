import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventContext';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, registerForEvent } = useEvents();

  const event = events.find((e) => e.id === id);
  const [form, setForm] = useState({ name: '', email: '', rollNo: '', department: 'BCA' });
  const [status, setStatus] = useState(null);

  if (!event) {
    return <p className="text-center py-10 text-red-600">Event not found.</p>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = registerForEvent(event.id, form);
    setStatus(res);
    if (res.success) {
      setForm({ name: '', email: '', rollNo: '', department: 'BCA' });
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <button onClick={() => navigate(-1)} className="text-sm text-indigo-600 hover:underline">
        ← Back
      </button>

      <div className="bg-white p-6 rounded-xl shadow-sm border space-y-3">
        <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
          {event.category}
        </span>
        <h1 className="text-2xl font-bold text-gray-900">{event.title}</h1>
        <p className="text-gray-600">{event.description}</p>
        <div className="grid sm:grid-cols-3 gap-3 pt-3 text-sm text-gray-700 border-t">
          <div><strong>Date:</strong> {event.date}</div>
          <div><strong>Time:</strong> {event.time}</div>
          <div><strong>Venue:</strong> {event.venue}</div>
        </div>
      </div>

      {/* Student Registration Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Student Registration</h2>
        {status && (
          <div className={`p-3 rounded-lg text-sm ${status.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {status.message}
          </div>
        )}
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            required
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            required
            type="email"
            placeholder="College Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Roll Number"
            value={form.rollNo}
            onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Department (e.g., BCA)"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <button type="submit" className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700">
          Confirm Registration
        </button>
      </form>
    </div>
  );
}