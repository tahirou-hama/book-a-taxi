
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="wrap section narrow">
      <h1>About Book_A_Taxi</h1>

      <p className="lead">
        We believe planning a journey should be simple, convenient,
        and accessible to everyone.
      </p>

      <p>
        Book_A_Taxi is a taxi ride-booking application designed to
        simplify the process of planning a journey. It provides an
        intuitive interface where users can explore different ride
        options, enter their travel details, and review their booking
        requests through a straightforward process.
      </p>

      <p>
        Our project focuses on creating a user-friendly digital
        experience that makes journey planning easier and more
        organized.
      </p>

      <h2>Our mission</h2>
      <p>
        To make the taxi-booking experience simpler through
        accessible design, clear information, and an intuitive
        booking process.
      </p>

      <h2>Our vision</h2>
      <p>
        To develop a reliable and user-centered digital platform
        that can evolve into a comprehensive taxi-booking solution.
      </p>

      <h2>Our core values</h2>
      <ul className="why">
        <li>
          <b>Simplicity.</b> Making the booking process easy to
          understand and navigate.
        </li>
        <li>
          <b>Transparency.</b> Presenting journey details clearly
          throughout the booking process.
        </li>
        <li>
          <b>Accessibility.</b> Creating an experience that works
          across different screen sizes and devices.
        </li>
        <li>
          <b>Continuous improvement.</b> Building and refining
          features based on usability and user needs.
        </li>
      </ul>

      <Link to="/booking" className="btn">
        Explore the booking experience
      </Link>
    </section>
  );
}
