import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { EventProvider } from './context/EventContext';
import Navbar from './components/Navbar';

const Home = lazy(() => import('./pages/Home'));
const AllEvents = lazy(() => import('./pages/AllEvents'));
const EventDetails = lazy(() => import('./pages/EventDetails'));
const StudentDashboard = lazy(() => import('./pages/StudentDashboard'));
const MyRegistrations = lazy(() => import('./pages/MyRegistrations'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

export default function App() {
  return (
    <EventProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50 text-gray-900">
          <Navbar />
          <main className="max-w-6xl mx-auto px-4 py-8">
            <Suspense fallback={<div className="text-center py-20 text-indigo-600 font-medium">Loading page...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/events" element={<AllEvents />} />
                <Route path="/events/:id" element={<EventDetails />} />
                <Route path="/student" element={<StudentDashboard />} />
                <Route path="/my-registrations" element={<MyRegistrations />} />
                <Route path="/admin" element={<AdminDashboard />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </BrowserRouter>
    </EventProvider>
  );
}