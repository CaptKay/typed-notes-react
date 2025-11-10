import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? "bg-emerald-500 text-slate-900"
        : "text-slate-200 hover:bg-slate-800/60"
    }`;

  return (
    <nav className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-5xl mx-auto flex items-center justify-between h-16 px-6">
        <span className="font-bold text-lg tracking-tight text-emerald-400">
          TypedNotes
        </span>
        <div className="flex gap-3">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/notes" className={linkClass}>
            Notes
          </NavLink>
          <NavLink to="/notes/new" className={linkClass}>
            New Note
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
