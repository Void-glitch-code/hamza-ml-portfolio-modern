import { NavLink } from "react-router-dom";
import { Monogram } from "./components/layout/Monogram";
import { Activity, BriefcaseBusiness, House, Mail, ScrollText } from "lucide-react";

const navigation = [
  { to: "/", label: "Home", icon: House, end: true },
  { to: "/projects", label: "Projects", icon: BriefcaseBusiness, end: true },
  { to: "/experience", label: "Experience", icon: ScrollText, end: true },
  { to: "/activity", label: "Activity", icon: Activity, end: true },
  { to: "/contact", label: "Contact", icon: Mail, end: true },
];

export function Header() {
  return (
    <header className="site-header" aria-label="Site navigation">
      <NavLink to="/" className="brand-home"><Monogram /></NavLink>
      <nav className="nav-links" aria-label="Main navigation">
        {navigation.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) => (isActive ? "active" : "")}
            aria-label={label}
            title={label}
          >
            <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
