import { Link } from 'react-router-dom'

function Home() {
  return (
    <main>

      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.badge}>🇸🇴 Mogadishu's Trusted Cooling Experts</span>
          <h1 style={styles.heroTitle}>
            Keeping Your Business <span style={styles.highlight}>Cool</span> & Running
          </h1>
          <p style={styles.heroSub}>
            Hirgal Business Solution provides professional AC installation, repair, 
            and cold storage solutions for small businesses across Mogadishu.
          </p>
          <div style={styles.heroButtons}>
            <Link to="/contact" style={styles.btnPrimary}>Get a Free Quote</Link>
            <Link to="/services" style={styles.btnOutline}>Our Services</Link>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section style={styles.stats}>
        <div style={styles.statsGrid}>
          {[
            { number: '200+', label: 'Businesses Served' },
            { number: '5+', label: 'Years Experience' },
            { number: '24/7', label: 'Support Available' },
            { number: '100%', label: 'Satisfaction Rate' },
          ].map((stat, i) => (
            <div key={i} style={styles.statCard}>
              <h2 style={styles.statNumber}>{stat.number}</h2>
              <p style={styles.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section style={styles.section}>
        <div style={styles.container}>
          <span style={styles.sectionBadge}>What We Do</span>
          <h2 style={styles.sectionTitle}>Our Core Services</h2>
          <p style={styles.sectionSub}>
            We specialize in keeping your business environment cool and your products fresh.
          </p>
          <div style={styles.servicesGrid}>
            {[
              {
                icon: '❄️',
                title: 'AC Installation',
                desc: 'Professional installation of air conditioning systems for offices, shops, and warehouses.',
              },
              {
                icon: '🔧',
                title: 'AC Repair & Maintenance',
                desc: 'Fast and reliable repair service to get your AC back running without long downtime.',
              },
              {
                icon: '🧊',
                title: 'Cold Storage Solutions',
                desc: 'Refrigeration and cold storage systems designed for restaurants, pharmacies, and food businesses.',
              },
            ].map((service, i) => (
              <div key={i} style={styles.serviceCard}>
                <div style={styles.serviceIcon}>{service.icon}</div>
                <h3 style={styles.serviceTitle}>{service.title}</h3>
                <p style={styles.serviceDesc}>{service.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/services" style={styles.btnPrimary}>View All Services</Link>
          </div>
        </div>
      </section>

      {/* WHY US SECTION */}
      <section style={{ ...styles.section, backgroundColor: '#f5f7fa' }}>
        <div style={styles.container}>
          <span style={styles.sectionBadge}>Why Hirgal</span>
          <h2 style={styles.sectionTitle}>Why Businesses Trust Us</h2>
          <div style={styles.whyGrid}>
            {[
              { icon: '⚡', title: 'Fast Response', desc: 'We show up quickly so your business never stops.' },
              { icon: '🏆', title: 'Expert Technicians', desc: 'Certified team with years of hands-on experience.' },
              { icon: '💰', title: 'Affordable Pricing', desc: 'Competitive rates built for small business budgets.' },
              { icon: '🛡️', title: 'Guaranteed Work', desc: 'All our repairs and installations come with a warranty.' },
            ].map((item, i) => (
              <div key={i} style={styles.whyCard}>
                <span style={styles.whyIcon}>{item.icon}</span>
                <h4 style={styles.whyTitle}>{item.title}</h4>
                <p style={styles.whyDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={styles.ctaBanner}>
        <div style={styles.container}>
          <h2 style={styles.ctaTitle}>Ready to Keep Your Business Cool?</h2>
          <p style={styles.ctaSub}>Contact us today and get a free consultation.</p>
          <div style={styles.ctaButtons}>
            <a href="tel:+252619355517" style={styles.btnWhite}>📞 Call Us Now</a>
            <a href="https://wa.me/252619355517" target="_blank" rel="noreferrer" style={styles.btnGreen}>
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #003A80 0%, #0057B8 60%, #1a6fd4 100%)',
    minHeight: '90vh',
    display: 'flex',
    alignItems: 'center',
    padding: '80px 24px',
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
    textAlign: 'center',
  },
  badge: {
    display: 'inline-block',
    backgroundColor: 'rgba(255,255,255,0.15)',
    color: '#ffffff',
    padding: '8px 18px',
    borderRadius: '999px',
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '24px',
    backdropFilter: 'blur(10px)',
  },
  heroTitle: {
    fontSize: 'clamp(32px, 6vw, 64px)',
    fontWeight: '900',
    color: '#ffffff',
    lineHeight: '1.15',
    marginBottom: '20px',
  },
  highlight: {
    color: '#D72638',
  },
  heroSub: {
    fontSize: '18px',
    color: 'rgba(255,255,255,0.85)',
    lineHeight: '1.7',
    marginBottom: '36px',
    maxWidth: '600px',
    margin: '0 auto 36px',
  },
  heroButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    backgroundColor: '#D72638',
    color: '#ffffff',
    padding: '14px 32px',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '16px',
    display: 'inline-block',
  },
  btnOutline: {
    backgroundColor: 'transparent',
    color: '#ffffff',
    padding: '14px 32px',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '16px',
    border: '2px solid rgba(255,255,255,0.6)',
    display: 'inline-block',
  },
  stats: {
    backgroundColor: '#003A80',
    padding: '40px 24px',
  },
  statsGrid: {
    maxWidth: '1000px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '24px',
    textAlign: 'center',
  },
  statCard: {
    padding: '16px',
  },
  statNumber: {
    fontSize: '40px',
    fontWeight: '900',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.7)',
    marginTop: '4px',
  },
  section: {
    padding: '80px 24px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    textAlign: 'center',
  },
  sectionBadge: {
    display: 'inline-block',
    backgroundColor: '#E8F0FE',
    color: '#0057B8',
    padding: '6px 16px',
    borderRadius: '999px',
    fontSize: '13px',
    fontWeight: '700',
    marginBottom: '16px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  sectionTitle: {
    fontSize: 'clamp(24px, 4vw, 40px)',
    fontWeight: '900',
    color: '#111827',
    marginBottom: '12px',
  },
  sectionSub: {
    fontSize: '16px',
    color: '#555555',
    maxWidth: '500px',
    margin: '0 auto 48px',
    lineHeight: '1.7',
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '28px',
    textAlign: 'left',
  },
  serviceCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '32px 28px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
    transition: 'transform 0.2s',
  },
  serviceIcon: {
    fontSize: '40px',
    marginBottom: '16px',
  },
  serviceTitle: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#111827',
    marginBottom: '10px',
  },
  serviceDesc: {
    fontSize: '15px',
    color: '#555555',
    lineHeight: '1.7',
  },
  whyGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '24px',
    marginTop: '40px',
    textAlign: 'left',
  },
  whyCard: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '28px 24px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  },
  whyIcon: {
    fontSize: '32px',
    display: 'block',
    marginBottom: '12px',
  },
  whyTitle: {
    fontSize: '18px',
    fontWeight: '800',
    color: '#111827',
    marginBottom: '8px',
  },
  whyDesc: {
    fontSize: '14px',
    color: '#555555',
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

export default Home