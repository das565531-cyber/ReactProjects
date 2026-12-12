import { useEvents } from '../context/EventContext';

export default function MyRegistrations() {
  const { events, registrations, cancelRegistration } = useEvents();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">My Registrations</h1>

      {registrations.length === 0 ? (
        <p className="text-gray-500 bg-white p-6 rounded-xl border text-center">
          No registrations found. Browse events to register!
        </p>
      ) : (
        <div className="space-y-4">
          {registrations.map((reg) => {
            const ev = events.find((e) => e.id === reg.eventId);
            return (
              <div key={reg.id} className="bg-white p-5 rounded-xl border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-bold text-lg text-gray-900">{ev ? ev.title : 'Deleted Event'}</h2>
                  <p className="text-sm text-gray-600">
                    Registered as: <strong>{reg.name}</strong> ({reg.rollNo} • {reg.department})
                  </p>
                  {ev && <p className="text-xs text-gray-500 mt-1">{ev.date} • {ev.venue}</p>}
                </div>
                <button
                  onClick={() => cancelRegistration(reg.id)}
                  className="bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-100"
                >
                  Cancel Registration
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}