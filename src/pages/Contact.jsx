
import { useState } from "react";
import Field from "../components/Field.jsx";
import { validateContact } from "../utils/validation.js";

const emptyForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [v, setV] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const change = (e) => {
    setV({ ...v, [e.target.name]: e.target.value });
    setSubmitted(false);
  };

  const submit = (e) => {
    e.preventDefault();

    const found = validateContact(v);
    setErrors(found);

    if (Object.keys(found).length === 0) {
      setSubmitted(true);
      setV({ ...emptyForm });
    } else {
      setSubmitted(false);
    }
  };

  return (
    <section className="wrap section narrow">
      <h1>Contact us</h1>

      <p className="lead">
        Have a question or feedback? Use the form below to try our contact
        experience.
      </p>

      <p>
        We welcome your questions, suggestions, and feedback.
      </p>

      {submitted && (
        <div className="success" role="status">
          <h2>Message validated successfully!</h2>
          <p>
            Thank you for trying our contact form.
            Your message passed the validation checks.
          </p>
          <p>
            <strong>Demo notice:</strong> This is a frontend demonstration.
            Your message has not been sent or stored on a server.
          </p>
        </div>
      )}

      <form onSubmit={submit} noValidate className="form">
        <Field id="c-name" label="Name" error={errors.name}>
          <input
            id="c-name"
            name="name"
            value={v.name}
            onChange={change}
            autoComplete="name"
            aria-invalid={!!errors.name}
          />
        </Field>

        <Field id="c-email" label="Email" error={errors.email}>
          <input
            id="c-email"
            name="email"
            type="email"
            value={v.email}
            onChange={change}
            autoComplete="email"
            aria-invalid={!!errors.email}
          />
        </Field>

        <Field id="c-message" label="Message" error={errors.message}>
          <textarea
            id="c-message"
            name="message"
            rows="5"
            value={v.message}
            onChange={change}
            aria-invalid={!!errors.message}
          />
        </Field>

        <button className="btn" type="submit">
          Validate message
        </button>
      </form>
    </section>
  );
}
