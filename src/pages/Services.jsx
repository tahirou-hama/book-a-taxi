import { Link } from "react-router-dom";
import { services } from "../data/services.js";

export default function Services() {
  return (
    <section className="wrap section">
      <h1>Explore our services</h1>

      <p className="lead">
        Discover different journey options and choose the service
        that best matches your travel plans.
      </p>

      <div className="grid">
        {services.map((s) => (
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
        <Link to="/booking" className="btn">
          Start a booking request
        </Link>
      </p>
    </section>
  );
}
