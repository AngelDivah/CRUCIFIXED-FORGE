import { Link } from "react-router-dom";
import PageTransition from "../components/animations/PageTransition";

function NotFound() {
  return (
    <PageTransition>
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1 style={{ fontSize: "100px", marginBottom: "20px" }}>
          404
        </h1>

        <h2>Page Not Found</h2>

        <p style={{ margin: "20px 0" }}>
          Sorry, the page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          style={{
            background: "#010630",
            color: "#fff",
            padding: "15px 30px",
            borderRadius: "50px",
            textDecoration: "none",
          }}
        >
          Back to Home
        </Link>
      </section>
    </PageTransition>
  );
}

export default NotFound;