import { cloneElement, isValidElement } from "react";

// Reusable field component: label + control + accessible error message.
export default function Field({ id, label, error, children }) {
  const errorId = `${id}-err`;

  const control = isValidElement(children)
    ? cloneElement(children, {
        "aria-invalid": error ? true : children.props["aria-invalid"],
        "aria-describedby": error
          ? [...new Set([
              ...(children.props["aria-describedby"] || "").split(" ").filter(Boolean),
              errorId,
            ])].join(" ")
          : children.props["aria-describedby"],
      })
    : children;

  return (
    <div className={error ? "field has-error" : "field"}>
      <label htmlFor={id}>{label}</label>

      {control}

      {error && (
        <p className="err" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
