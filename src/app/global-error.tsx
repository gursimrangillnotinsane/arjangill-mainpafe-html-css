"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#ffffff",
          color: "#0a0a0b",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div>
          <p style={{ color: "#b91c1c", fontWeight: 700, letterSpacing: "0.1em" }}>
            ARJAN GILL SOUNDS AND LIGHT
          </p>
          <h1 style={{ fontSize: "2rem", margin: "1rem 0" }}>Something went wrong</h1>
          <p style={{ color: "#3f3f46", marginBottom: "2rem" }}>
            We could not load the page. Please try again, or call +91 98553 27591.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              border: 0,
              borderRadius: 999,
              padding: "0.9rem 1.8rem",
              background: "#dc2626",
              color: "#ffffff",
              fontSize: "1rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
          {error.digest ? (
            <p style={{ marginTop: "1.5rem", color: "#a1a1aa", fontSize: "0.85rem" }}>
              Reference: {error.digest}
            </p>
          ) : null}
        </div>
      </body>
    </html>
  );
}
