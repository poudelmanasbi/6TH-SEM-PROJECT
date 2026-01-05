import { Link, NavLink } from "react-router-dom";

const NavItem = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `px-2 py-1 rounded-md text-sm ${
        isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-gray-900"
      }`
    }
  >
    {children}
  </NavLink>
);

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto h-14 px-4 md:px-6 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight">
          📚 <span className="text-blue-600">LibManage</span>
        </Link>

        <nav className="hidden md:flex items-center gap-4">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/books">Books</NavItem>
          <NavItem to="/about">About</NavItem>
          <NavItem to="/dashboard">Dashboard</NavItem>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="text-sm px-3 py-1.5 rounded-md border hover:bg-gray-50"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="text-sm px-3 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
}
