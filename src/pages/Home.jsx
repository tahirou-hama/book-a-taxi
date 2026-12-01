
import { Link } from "react-router-dom";
import { services } from "../data/services.js";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Your journey starts with a simple booking.</h1>

            <p className="lead">
              Planning a trip? Choose your preferred ride, enter your
              journey details, and review your booking request in just
              a few simple steps.
            </p>

            <div className="row">
              <Link to="/booking" className="btn">
                Book a Ride
              </Link>

              <Link to="/services" className="btn btn-ghost">
                Explore services
              </Link>
            </div>
          </div>

          <div className="meter" aria-label="Booking process overview">
            <span>Your next journey</span>
            <b>Simple</b>
            <small>Choose a ride. Enter your details. Review your request.</small>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="wrap section">
        <h2>Choose a ride that fits your journey</h2>

        <p className="lead">
          Explore our available ride categories and select the option
          that best matches your travel needs.
        </p>

        <div className="grid">
          {services.slice(0, 3).map((s) => (
            <article className="card" key={s.id}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>

              <Link to={`/booking?service=${s.id}`}>
                Select this service
              </Link>
            </article>
          ))}
        </div>

        <p style={{ marginTop: "24px" }}>
          <Link to="/services" className="btn btn-ghost">
            View all services
          </Link>
        </p>
      </section>

      {/* Why Choose Us Section */}
      <section className="band">
        <div className="wrap">
          <h2>Designed around your journey</h2>

          <ul className="why">
            <li>
              <b>Multiple ride options.</b> Explore different service
              categories for your travel needs.
            </li>

            <li>
              <b>Simple booking process.</b> Enter your journey details
              through an easy-to-use booking form.
            </li>

            <li>
              <b>Clear journey information.</b> Review your pickup,
              destination, date, time, and passenger details.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
