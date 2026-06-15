function Services() {
  return (
    <main>

      {/* PAGE HERO */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.badge}>What We Offer</span>
          <h1 style={styles.heroTitle}>Our Services</h1>
          <p style={styles.heroSub}>
            Professional cooling solutions built for Mogadishu's small businesses.
            Fast, reliable, and affordable.
          </p>
        </div>
      </section>

      {/* AC INSTALLATION */}
      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.serviceBlock}>
            <div style={styles.serviceInfo}>
              <span style={styles.sectionBadge}>Service 01</span>
              <h2 style={styles.serviceTitle}>AC Installation</h2>
              <p style={styles.serviceDesc}>
                We install all types of air conditioning systems for offices, shops, 
                restaurants, clinics, and warehouses across Mogadishu. Our team handles 
                everything from site assessment to full installation and testing.
              </p>
              <ul style={styles.featureList}>
                {[
                  'Split AC systems for offices & shops',
                  'Central AC for larger spaces',
                  'Cassette & ceiling units',
                  'Post-installation testing & handover',
                  'Guidance on proper usage & maintenance',
                ].map((item, i) => (
                  <li key={i} style={styles.featureItem}>
                    <span style={styles.checkIcon}>✅</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={styles.serviceImageBox}>
              <div style={{ ...styles.iconBox, backgroundColor: '#E8F0FE' }}>
                <span style={styles.bigIcon}>❄️</span>
                <p style={styles.iconLabel}>AC Installation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AC REPAIR */}
      <section style={{ ...styles.section, backgroundColor: '#f5f7fa' }}>
        <div style={styles.container}>
          <div style={{ ...styles.serviceBlock, flexDirection: 'row-reverse' }}>
            <div style={styles.serviceInfo}>
              <span style={styles.sectionBadge}>Service 02</span>
              <h2 style={styles.serviceTitle}>AC Repair & Maintenance</h2>
              <p style={styles.serviceDesc}>
                Is your AC not cooling properly? Making strange noises? We diagnose 
                and fix all AC problems fast so your business doesn't suffer from 
                downtime. We also offer scheduled maintenance plans.
              </p>
              <ul style={styles.featureList}>
                {[
                  'Gas refill & refrigerant top-up',
                  'Compressor & motor repair',
                  'Electrical fault diagnosis',
                  'Filter cleaning & deep servicing',
                  'Scheduled maintenance contracts',
                ].map((item, i) => (
                  <li key={i} style={styles.featureItem}>
                    <span style={styles.checkIcon}>✅</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={styles.serviceImageBox}>
              <div style={{ ...styles.iconBox, backgroundColor: '#FFF0F0' }}>
                <span style={styles.bigIcon}>🔧</span>
                <p style={styles.iconLabel}>AC Repair</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COLD STORAGE */}
      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.serviceBlock}>
            <div style={styles.serviceInfo}>
              <span style={styles.sectionBadge}>Service 03</span>
              <h2 style={styles.serviceTitle}>Cold Storage & Refrigeration</h2>
              <p style={styles.serviceDesc}>
                Keep your products fresh and your customers happy. We install and 
                maintain cold storage and refrigeration systems for restaurants, 
                pharmacies, supermarkets, and food businesses.
              </p>
              <ul style={styles.featureList}>
                {[
                  'Walk-in cold rooms installation',
                  'Commercial refrigerator servicing',
                  'Freezer repair & maintenance',
                  'Temperature monitoring setup',
                  'Emergency refrigeration repair',
                ].map((item, i) => (
                  <li key={i} style={styles.featureItem}>
                    <span style={styles.checkIcon}>✅</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={styles.serviceImageBox}>
              <div style={{ ...styles.iconBox, backgroundColor: '#E8F8F0' }}>
                <span style={styles.bigIcon}>🧊</span>
                <p style={styles.iconLabel}>Cold Storage</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section style={{ ...styles.section, backgroundColor: '#003A80' }}>
        <div style={styles.container}>
          <span style={{ ...styles.sectionBadge, backgroundColor: 'rgba(255,255,255,0.15)', color: '#fff' }}>
            How It Works
          </span>
          <h2 style={{ ...styles.sectionTitle, color: '#ffffff' }}>Our Simple Process</h2>
          <div style={styles.processGrid}>
            {[
              { step: '01', title: 'Contact Us', desc: 'Call or WhatsApp us to describe your problem or request.' },
              { step: '02', title: 'Site Visit', desc: 'Our technician visits your location to assess the situation.' },
              { step: '03', title: 'Get a Quote', desc: 'We give you a clear, honest price with no hidden charges.' },
              { step: '04', title: 'Job Done', desc: 'We complete the work fast and make sure you\'re satisfied.' },
            ].map((item, i) => (
              <div key={i} style={styles.processCard}>
                <div style={styles.stepNumber}>{item.step}</div>
                <h4 style={styles.stepTitle}>{item.title}</h4>
                <p style={styles.stepDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaBanner}>
        <h2 style={styles.ctaTitle}>Need Any of These Services?</h2>
        <p style={styles.ctaSub}>We're just one call away. Get your free quote today.</p>
        <div style={styles.ctaButtons}>
          <a href="tel:+252619355517" style={styles.btnWhite}>📞 Call Now</a>
          <a href="https://wa.me/252619355517" target="_blank" rel="noreferrer" style={styles.btnGreen}>
            💬 WhatsApp
          </a>
        </div>
      </section>

    </main>
  )
}

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #003A80 0%, #0057B8 100%)',
    padding: '100px 24px',
    textAlign: 'center',
  },
  heroContent: {
    maxWidth: '700px',
    margin: '0 auto',
  },
  badge: {
    display: 'inline-block',
    backgroundColor: 'rgba(255,255,255,0.15)',
    color: '#ffffff',
    padding: '8px 18px',
    borderRadius: '999px',
    fontSize: '13px',
    fontWeight: '700',
    marginBottom: '20px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  heroTitle: {
    fontSize: 'clamp(36px, 6vw, 64px)',
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: '16px',
  },
  heroSub: {
    fontSize: '18px',
    color: 'rgba(255,255,255,0.85)',
    lineHeight: '1.7',
  },
  section: {
    padding: '80px 24px',
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    textAlign: 'center',
  },
  sectionBadge: {
    display: 'inline-block',
    backgroundColor: '#E8F0FE',
    color: '#0057B8',
    padding: '6px 16px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: '700',
    marginBottom: '12px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  sectionTitle: {
    fontSize: 'clamp(24px, 4vw, 40px)',
    fontWeight: '900',
    color: '#111827',
    marginBottom: '40px',
  },
  serviceBlock: {
    display: 'flex',
    alignItems: 'center',
    gap: '60px',
    textAlign: 'left',
    flexWrap: 'wrap',
  },
  serviceInfo: {
    flex: '1',
    minWidth: '280px',
  },
  serviceTitle: {
    fontSize: '32px',
    fontWeight: '900',
    color: '#111827',
    marginBottom: '16px',
    marginTop: '8px',
  },
  serviceDesc: {
    fontSize: '16px',
    color: '#555555',
    lineHeight: '1.8',
    marginBottom: '24px',
  },
  featureList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  featureItem: {
    fontSize: '15px',
    color: '#333333',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  checkIcon: {
    fontSize: '16px',
  },
  serviceImageBox: {
    flex: '1',
    minWidth: '260px',
    display: 'flex',
    justifyContent: 'center',
  },
  iconBox: {
    width: '100%',
    maxWidth: '360px',
    borderRadius: '20px',
    padding: '60px 40px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigIcon: {
    fontSize: '80px',
    display: 'block',
    marginBottom: '16px',
  },
  iconLabel: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#111827',
  },
  processGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '24px',
    marginTop: '40px',
  },
  processCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: '12px',
    padding: '32px 24px',
    textAlign: 'center',
    border: '1px solid rgba(255,255,255,0.12)',
  },
  stepNumber: {
    fontSize: '36px',
    fontWeight: '900',
    color: '#D72638',
    marginBottom: '12px',
  },
  stepTitle: {
    fontSize: '18px',
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: '10px',
  },
  stepDesc: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.75)',
    lineHeight: '1.6',
  },
  ctaBanner: {
    background: 'linear-gradient(135deg, #D72638, #a81c2a)',
    padding: '80px 24px',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: 'clamp(24px, 4vw, 40px)',
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: '12px',
  },
  ctaSub: {
    fontSize: '18px',
    color: 'rgba(255,255,255,0.85)',
    marginBottom: '36px',
  },
  ctaButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  btnWhite: {
    backgroundColor: '#ffffff',
    color: '#D72638',
    padding: '14px 32px',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '16px',
    display: 'inline-block',
  },
  btnGreen: {
    backgroundColor: '#25D366',
    color: '#ffffff',
    padding: '14px 32px',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '16px',
    display: 'inline-block',
  },
}

export default Services