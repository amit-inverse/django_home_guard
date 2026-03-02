export default function ThankYouPage() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1>🎉 Thank You!</h1>
      <p>Your order has been placed successfully.</p>

      <hr />

      <p style={{ margin: "10px 0" }}>
        <a
          href="/"
          style={{
            textDecoration: "none",
            color: "#0070f3",
            fontWeight: "500",
          }}
        >
          Home Guard
        </a>
      </p>
    </div>
  );
}