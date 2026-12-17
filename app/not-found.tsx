import { contactDetails } from "@/data/contact";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #B9559A, #8B3D6F)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        fontFamily: "'Urbanist', sans-serif",
      }}
    >
      <div style={{ maxWidth: "42rem", margin: "0 auto", textAlign: "center" }}>
        {/* 404 Illustration */}
        <div style={{ marginBottom: "2rem" }}>
          <div
            style={{
              fontSize: "9rem",
              fontWeight: "bold",
              color: "white",
              opacity: 0.2,
              marginBottom: "1rem",
            }}
          >
            404
          </div>
          <h1
            style={{
              fontSize: "2.5rem",
              fontWeight: "bold",
              color: "white",
              marginBottom: "1rem",
            }}
          >
            Page Not Found
          </h1>
          <p
            style={{
              fontSize: "1.25rem",
              color: "#d1d5db",
              marginBottom: "2rem",
            }}
          >
            Oops! The page you&apos;re looking for doesn&apos;t exist. It might have been
            moved, deleted, or you entered the wrong URL.
          </p>
        </div>

        {/* Contact Information */}
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            borderRadius: "1rem",
            padding: "2rem",
            marginBottom: "2rem",
            border: "1px solid rgba(255, 255, 255, 0.2)",
          }}
        >
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              color: "white",
              marginBottom: "1.5rem",
            }}
          >
            Need Help? Get in Touch
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1.5rem",
              marginBottom: "1.5rem",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                color: "white",
              }}
            >
              <div style={{ textAlign: "left" }}>
                <p style={{ fontWeight: "500" }}>Email Us</p>
                <a href={`mailto:${contactDetails.email}`} style={{ color: "#d1d5db" }}>
                  {contactDetails.email}
                </a>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                color: "white",
              }}
            >
              <div style={{ textAlign: "left" }}>
                <p style={{ fontWeight: "500" }}>Call Us</p>
                <a href={`tel:${contactDetails.phone}`} style={{ color: "#d1d5db" }}>
                  {contactDetails.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <a
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              backgroundColor: "white",
              color: "#B9559A",
              padding: "0.75rem 2rem",
              borderRadius: "0.5rem",
              fontWeight: "600",
              textDecoration: "none",
            }}
          >
            ← Back to Homepage
          </a>

          <a
            href="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              backgroundColor: "rgba(185, 85, 154, 0.2)",
              color: "white",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              padding: "0.75rem 2rem",
              borderRadius: "0.5rem",
              fontWeight: "600",
              textDecoration: "none",
            }}
          >
            Contact Us
          </a>
        </div>

        {/* Additional Links */}
        <div style={{ marginTop: "3rem", color: "#9ca3af" }}>
          <p style={{ marginBottom: "1rem" }}>
            You might also be interested in:
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "1rem",
            }}
          >
            <a
              href="/services"
              style={{ color: "#d1d5db", textDecoration: "none" }}
            >
              Our Services
            </a>
            <a
              href="/portfolio"
              style={{ color: "#d1d5db", textDecoration: "none" }}
            >
              Portfolio
            </a>
            <a
              href="/about"
              style={{ color: "#d1d5db", textDecoration: "none" }}
            >
              About Us
            </a>
            <a
              href="/career"
              style={{ color: "#d1d5db", textDecoration: "none" }}
            >
              Careers
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
