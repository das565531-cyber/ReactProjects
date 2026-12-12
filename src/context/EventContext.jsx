import { createContext, useContext, useState, useEffect } from 'react';

const EventContext = createContext();

const INITIAL_EVENTS = [
  {
    id: '1',
    title: 'Annual Tech Hackathon 2026',
    category: 'Technical',
    date: '2026-12-20',
    time: '09:00 AM',
    venue: 'Main Auditorium, Block A',
    seats: 120,
    description: 'A 24-hour coding marathon focused on AI, Web Dev, and Cloud solutions.',
  },
  {
    id: '2',
    title: 'Cultural Fest: Resonance',
    category: 'Cultural',
    date: '2026-12-24',
    time: '05:00 PM',
    venue: 'Open Air Theatre',
    seats: 300,
    description: 'Music, dance, and drama performances by college clubs and guest artists.',
  },
  {
    id: '3',
    title: 'React & Modern Web Workshop',
    category: 'Workshop',
    date: '2026-12-28',
    time: '11:00 AM',
    venue: 'Computer Lab 3',
    seats: 60,
    description: 'Hands-on session covering React Hooks, Routing, and Performance Optimization.',
  },
];

export function EventProvider({ children }) {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('campus_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [registrations, setRegistrations] = useState(() => {
    const saved = localStorage.getItem('campus_registrations');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('campus_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('campus_registrations', JSON.stringify(registrations));
  }, [registrations]);

  const addEvent = (eventData) => {
    const newEvent = { ...eventData, id: Date.now().toString() };
    setEvents((prev) => [newEvent, ...prev]);
  };

  const updateEvent = (id, updatedData) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, ...updatedData } : ev))
    );
  };

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    setRegistrations((prev) => prev.filter((reg) => reg.eventId !== id));
  };

  const registerForEvent = (eventId, studentInfo) => {
    const alreadyRegistered = registrations.some(
      (r) => r.eventId === eventId && r.email === studentInfo.email
    );
    if (alreadyRegistered) return { success: false, message: 'Already registered with this email.' };

    const newReg = {
      id: Date.now().toString(),
      eventId,
      ...studentInfo,
      registeredAt: new Date().toLocaleDateString(),
    };
    setRegistrations((prev) => [newReg, ...prev]);
    return { success: true, message: 'Registration successful!' };
  };

  const cancelRegistration = (regId) => {
    setRegistrations((prev) => prev.filter((r) => r.id !== regId));
  };

  return (
    <EventContext.Provider
      value={{
        events,
        registrations,
        addEvent,
        updateEvent,
        deleteEvent,
        registerForEvent,
        cancelRegistration,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export const useEvents = () => useContext(EventContext);