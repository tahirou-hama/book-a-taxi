
import { useEffect, useId, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const menuId = useId();
  const buttonRef = useRef(null);

  const close = () => setOpen(false);

  // Close the mobile menu when the user presses Escape.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header className="nav">
      <a href="#main" className="skip">
        Skip to content
      </a>

      <div className="nav-inner">
        <Link to="/" className="logo" onClick={close}>
          Book_A_Taxi
        </Link>

        <button
          ref={buttonRef}
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((previous) => !previous)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id={menuId}
          className={open ? "links open" : "links"}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={close}
            >
              {link.label}
            </NavLink>
          ))}

          <NavLink
            to="/booking"
            className="btn btn-small"
            onClick={close}
          >
            Book a Ride
          </NavLink>
        </nav>
      </div>

      <div className="checker" aria-hidden="true" />
    </header>
  );
}