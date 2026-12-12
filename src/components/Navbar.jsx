import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/events', label: 'All Events' },
  { path: '/student', label: 'Student Dashboard' },
  { path: '/my-registrations', label: 'My Registrations' },
  { path: '/admin', label: 'Admin Dashboard' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="bg-indigo-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <Calendar className="w-6 h-6" />
          <span>CampusEvents</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-5 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`hover:text-indigo-200 transition ${
                pathname === link.path ? 'underline underline-offset-4 font-semibold' : ''
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-indigo-800 px-4 pb-4 flex flex-col gap-3 text-sm">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className="py-1 border-b border-indigo-700"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}