import { Link } from "react-router-dom";

function Plan() {
  return (
    <main>
      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.badge}>❄️ Service Plans</span>

          <h1 style={styles.heroTitle}>
            Flexible Cooling Support For Every
            <span style={styles.highlight}> Business</span>
          </h1>

          <p style={styles.heroSub}>
            Whether you need continuous maintenance or emergency support,
            Hirgal Business Solution is ready to keep your cooling systems
            operating at their best.
          </p>

          <div style={styles.heroButtons}>
            <Link to="/contact" style={styles.btnPrimary}>
              Contact Us
            </Link>

            <Link to="/services" style={styles.btnOutline}>
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* PLANS SECTION */}
      <section style={styles.section}>
        <div style={styles.container}>
          <span style={styles.sectionBadge}>Our Plans</span>

          <h2 style={styles.sectionTitle}>
            Choose The Support That's Right For You
          </h2>

          <p style={styles.sectionSub}>
            We offer two service options designed to meet the needs of
            businesses, offices, hotels, restaurants, and residential clients.
          </p>

          <div style={styles.servicesGrid}>
            {/* Subscription Plan */}
            <div style={styles.serviceCard}>
              <div style={styles.serviceIcon}>⭐</div>

              <h3 style={styles.serviceTitle}>
                Priority Service Subscription
              </h3>

              <p style={styles.serviceDesc}>
                Our subscription clients receive the highest level of service.
                This plan is ideal for businesses that depend on reliable
                cooling systems every day.
              </p>

              <ul style={styles.list}>
                <li>Priority response from our team</li>
                <li>Regular maintenance and inspections</li>
                <li>Professional technical support</li>
                <li>Reduced risk of unexpected breakdowns</li>
                <li>Long-term partnership and reliability</li>
              </ul>

              <p style={styles.serviceDesc}>
                We are committed to providing exceptional support and dependable
                service. Contact us today and our team will create a customized
                plan with a customer-friendly rate tailored to your needs.
              </p>
            </div>

            {/* Emergency Plan */}
            <div style={styles.serviceCard}>
              <div style={styles.serviceIcon}>🚨</div>

              <h3 style={styles.serviceTitle}>
                Emergency Service Call
              </h3>

              <p style={styles.serviceDesc}>
                Sometimes problems happen unexpectedly. When your cooling
                system stops working or develops a fault, our team is ready
                to assist you quickly and professionally.
              </p>

              <ul style={styles.list}>
                <li>Fast troubleshooting and diagnosis</li>
                <li>Professional repair services</li>
                <li>Support when urgent issues arise</li>
                <li>Experienced cooling system technicians</li>
                <li>Reliable and efficient solutions</li>
              </ul>

              <p style={styles.serviceDesc}>
                Whenever you notice something wrong with your cooling system,
                simply contact us. Our team is ready to help restore comfort
                and minimize downtime as quickly as possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaBanner}>
        <div style={styles.container}>
          <h2 style={styles.ctaTitle}>
            Need Cooling System Support?
          </h2>

          <p style={styles.ctaSub}>
            Our team is ready to assist you with maintenance, repairs, and
            cooling solutions.
          </p>

          <div style={styles.ctaButtons}>
            <a href="tel:+252619355517" style={styles.btnWhite}>
              📞 Call Us Now
            </a>

            <a
              href="https://wa.me/252619355517"
              target="_blank"
              rel="noreferrer"
              style={styles.btnGreen}
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

const styles = {
  hero: {
    background:
      "linear-gradient(135deg, #003A80 0%, #0057B8 60%, #1a6fd4 100%)",
    minHeight: "70vh",
    display: "flex",
    alignItems: "center",
    padding: "80px 24px",
  },

  heroContent: {
    maxWidth: "800px",
    margin: "0 auto",
    textAlign: "center",
  },

  badge: {
    display: "inline-block",
    backgroundColor: "rgba(255,255,255,0.15)",
    color: "#ffffff",
    padding: "8px 18px",
    borderRadius: "999px",
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "24px",
  },

  heroTitle: {
    fontSize: "clamp(32px, 6vw, 64px)",
    fontWeight: "900",
    color: "#ffffff",
    lineHeight: "1.15",
    marginBottom: "20px",
  },

  highlight: {
    color: "#D72638",
  },

  heroSub: {
    fontSize: "18px",
    color: "rgba(255,255,255,0.85)",
    lineHeight: "1.7",
    maxWidth: "650px",
    margin: "0 auto 36px",
  },

  heroButtons: {
    display: "flex",
    gap: "16px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  btnPrimary: {
    backgroundColor: "#D72638",
    color: "#ffffff",
    padding: "14px 32px",
    borderRadius: "8px",
    fontWeight: "700",
    fontSize: "16px",
    display: "inline-block",
    textDecoration: "none",
  },

  btnOutline: {
    backgroundColor: "transparent",
    color: "#ffffff",
    padding: "14px 32px",
    borderRadius: "8px",
    fontWeight: "700",
    fontSize: "16px",
    border: "2px solid rgba(255,255,255,0.6)",
    display: "inline-block",
    textDecoration: "none",
  },

  section: {
    padding: "80px 24px",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    textAlign: "center",
  },

  sectionBadge: {
    display: "inline-block",
    backgroundColor: "#E8F0FE",
    color: "#0057B8",
    padding: "6px 16px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "700",
    marginBottom: "16px",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },

  sectionTitle: {
    fontSize: "clamp(24px, 4vw, 40px)",
    fontWeight: "900",
    color: "#111827",
    marginBottom: "12px",
  },

  sectionSub: {
    fontSize: "16px",
    color: "#555555",
    maxWidth: "600px",
    margin: "0 auto 48px",
    lineHeight: "1.7",
  },

  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "28px",
    textAlign: "left",
  },

  serviceCard: {
    backgroundColor: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "32px 28px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
  },

  serviceIcon: {
    fontSize: "40px",
    marginBottom: "16px",
  },

  serviceTitle: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#111827",
    marginBottom: "16px",
  },

  serviceDesc: {
    fontSize: "15px",
    color: "#555555",
    lineHeight: "1.7",
    marginBottom: "16px",
  },

  list: {
    paddingLeft: "20px",
    marginBottom: "20px",
    color: "#555555",
    lineHeight: "2",
  },

  ctaBanner: {
    background: "linear-gradient(135deg, #D72638, #a81c2a)",
    padding: "80px 24px",
    textAlign: "center",
  },

  ctaTitle: {
    fontSize: "clamp(24px, 4vw, 40px)",
    fontWeight: "900",
    color: "#ffffff",
    marginBottom: "12px",
  },

  ctaSub: {
    fontSize: "18px",
    color: "rgba(255,255,255,0.85)",
    marginBottom: "36px",
  },

  ctaButtons: {
    display: "flex",
    gap: "16px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  btnWhite: {
    backgroundColor: "#ffffff",
    color: "#D72638",
    padding: "14px 32px",
    borderRadius: "8px",
    fontWeight: "700",
    fontSize: "16px",
    display: "inline-block",
    textDecoration: "none",
  },

  btnGreen: {
    backgroundColor: "#25D366",
    color: "#ffffff",
    padding: "14px 32px",
    borderRadius: "8px",
    fontWeight: "700",
    fontSize: "16px",
    display: "inline-block",
    textDecoration: "none",
  },
};

export default Plan;