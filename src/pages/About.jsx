import { Link } from 'react-router-dom'

function About() {
  return (
    <main>

      {/* PAGE HERO */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.badge}>Who We Are</span>
          <h1 style={styles.heroTitle}>About Hirgal Business Solution</h1>
          <p style={styles.heroSub}>
            Born in Mogadishu, built for Mogadishu. We are a team of passionate 
            cooling experts dedicated to keeping local businesses comfortable and productive.
          </p>
        </div>
      </section>

      {/* STORY SECTION */}
      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.storyBlock}>
            <div style={styles.storyInfo}>
              <span style={styles.sectionBadge}>Our Story</span>
              <h2 style={styles.storyTitle}>Built From the Ground Up</h2>
              <p style={styles.storyText}>
                Hirgal Business Solution was founded with a simple mission — to provide 
                Mogadishu's small businesses with reliable, affordable, and professional 
                cooling services they can trust.
              </p>
              <p style={styles.storyText}>
                We saw businesses struggling with broken AC units, spoiled food products, 
                and uncomfortable working environments. We decided to change that. 
                With skilled technicians and a commitment to quality, we've grown into 
                one of Mogadishu's most trusted cooling solution providers.
              </p>
              <p style={styles.storyText}>
                Today we serve over 200 businesses across the city — from small 
                restaurants and pharmacies to offices and warehouses.
              </p>
            </div>
            <div style={styles.storyVisual}>
              <div style={styles.visualBox}>
                <span style={styles.visualIcon}>🏢</span>
                <p style={styles.visualText}>Hirgal Business Solution</p>
                <p style={styles.visualSub}>Mogadishu, Somalia</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section style={{ ...styles.section, backgroundColor: '#f5f7fa' }}>
        <div style={styles.container}>
          <span style={styles.sectionBadge}>Our Purpose</span>
          <h2 style={styles.sectionTitle}>Mission & Vision</h2>
          <div style={styles.mvGrid}>
            <div style={styles.mvCard}>
              <div style={styles.mvIcon}>🎯</div>
              <h3 style={styles.mvTitle}>Our Mission</h3>
              <p style={styles.mvText}>
                To deliver fast, reliable, and affordable cooling solutions that help 
                Mogadishu's small businesses run smoothly — every single day.
              </p>
            </div>
            <div style={{ ...styles.mvCard, borderTop: '4px solid #D72638' }}>
              <div style={styles.mvIcon}>🔭</div>
              <h3 style={styles.mvTitle}>Our Vision</h3>
              <p style={styles.mvText}>
                To become Somalia's leading cooling and refrigeration service provider, 
                known for excellence, integrity, and community impact.
              </p>
            </div>
            <div style={styles.mvCard}>
              <div style={styles.mvIcon}>💎</div>
              <h3 style={styles.mvTitle}>Our Values</h3>
              <p style={styles.mvText}>
                Honesty in every quote. Quality in every job. Respect for every 
                customer. We treat your business like it's our own.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={styles.statsSection}>
        <div style={styles.statsGrid}>
          {[
            { number: '200+', label: 'Businesses Served' },
            { number: '5+', label: 'Years in Business' },
            { number: '3', label: 'Core Services' },
            { number: '24/7', label: 'Customer Support' },
          ].map((stat, i) => (
            <div key={i} style={styles.statCard}>
              <h2 style={styles.statNumber}>{stat.number}</h2>
              <p style={styles.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM VALUES */}
      <section style={styles.section}>
        <div style={styles.container}>
          <span style={styles.sectionBadge}>Our Team</span>
          <h2 style={styles.sectionTitle}>The People Behind Hirgal</h2>
          <p style={styles.sectionSub}>
            Our technicians are certified, experienced, and proud to serve the 
            businesses of Mogadishu every day.
          </p>
          <div style={styles.teamGrid}>
            {[
              { icon: '👷', role: 'Lead Technicians', desc: 'Certified experts in AC and refrigeration systems with years of hands-on experience.' },
              { icon: '📞', role: 'Customer Support', desc: 'Always available to take your call, answer questions, and schedule visits quickly.' },
              { icon: '🚗', role: 'Field Team', desc: 'A dedicated team that reaches your location fast and gets the job done right.' },
            ].map((member, i) => (
              <div key={i} style={styles.teamCard}>
                <span style={styles.teamIcon}>{member.icon}</span>
                <h4 style={styles.teamRole}>{member.role}</h4>
                <p style={styles.teamDesc}>{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY LOCAL */}
      <section style={styles.localSection}>
        <div style={styles.localContainer}>
          <div style={styles.localText}>
            <span style={{ ...styles.sectionBadge, backgroundColor: 'rgba(255,255,255,0.15)', color: '#fff' }}>
              Proudly Local
            </span>
            <h2 style={styles.localTitle}>We Understand Mogadishu</h2>
            <p style={styles.localDesc}>
              We're not just a company operating in Mogadishu — we are from Mogadishu. 
              We understand the climate, the challenges, and the needs of local businesses 
              better than anyone else.
            </p>
            <p style={styles.localDesc}>
              That's why we offer services that are fast, practical, and priced fairly 
              for the local market. When you work with Hirgal, you're supporting a 
              local business that genuinely cares.
            </p>
            <Link to="/contact" style={styles.localBtn}>Get in Touch →</Link>
          </div>
          <div style={styles.localVisual}>
            <div style={styles.localIconBox}>
              <span style={{ fontSize: '80px' }}>🇸🇴</span>
              <p style={{ color: '#fff', fontWeight: '700', fontSize: '18px', marginTop: '16px' }}>
                Mogadishu, Somalia
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaBanner}>
        <h2 style={styles.ctaTitle}>Want to Work With Us?</h2>
        <p style={styles.ctaSub}>Reach out today — we'd love to help your business.</p>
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
    fontSize: 'clamp(32px, 5vw, 56px)',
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
    marginBottom: '12px',
  },
  sectionSub: {
    fontSize: '16px',
    color: '#555555',
    maxWidth: '500px',
    margin: '0 auto 48px',
    lineHeight: '1.7',
  },
  storyBlock: {
    display: 'flex',
    alignItems: 'center',
    gap: '60px',
    textAlign: 'left',
    flexWrap: 'wrap',
  },
  storyInfo: {
    flex: '1',
    minWidth: '280px',
  },
  storyTitle: {
    fontSize: '36px',
    fontWeight: '900',
    color: '#111827',
    marginBottom: '20px',
    marginTop: '8px',
  },
  storyText: {
    fontSize: '16px',
    color: '#555555',
    lineHeight: '1.8',
    marginBottom: '16px',
  },
  storyVisual: {
    flex: '1',
    minWidth: '260px',
    display: 'flex',
    justifyContent: 'center',
  },
  visualBox: {
    backgroundColor: '#E8F0FE',
    borderRadius: '20px',
    padding: '60px 40px',
    textAlign: 'center',
    width: '100%',
    maxWidth: '360px',
  },
  visualIcon: {
    fontSize: '80px',
    display: 'block',
    marginBottom: '16px',
  },
  visualText: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#0057B8',
  },
  visualSub: {
    fontSize: '14px',
    color: '#555555',
    marginTop: '6px',
  },
  mvGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '24px',
    marginTop: '40px',
  },
  mvCard: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '36px 28px',
    textAlign: 'left',
    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
    borderTop: '4px solid #0057B8',
  },
  mvIcon: {
    fontSize: '36px',
    marginBottom: '16px',
  },
  mvTitle: {
    fontSize: '22px',
    fontWeight: '800',
    color: '#111827',
    marginBottom: '12px',
  },
  mvText: {
    fontSize: '15px',
    color: '#555555',
    lineHeight: '1.7',
  },
  statsSection: {
    backgroundColor: '#003A80',
    padding: '60px 24px',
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
    fontSize: '48px',
    fontWeight: '900',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.7)',
    marginTop: '6px',
  },
  teamGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px',
    marginTop: '40px',
  },
  teamCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '36px 28px',
    textAlign: 'center',
    boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
  },
  teamIcon: {
    fontSize: '48px',
    display: 'block',
    marginBottom: '16px',
  },
  teamRole: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#111827',
    marginBottom: '10px',
  },
  teamDesc: {
    fontSize: '15px',
    color: '#555555',
    lineHeight: '1.7',
  },
  localSection: {
    background: 'linear-gradient(135deg, #003A80 0%, #0057B8 100%)',
    padding: '80px 24px',
  },
  localContainer: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    gap: '60px',
    flexWrap: 'wrap',
  },
  localText: {
    flex: '1',
    minWidth: '280px',
    textAlign: 'left',
  },
  localTitle: {
    fontSize: 'clamp(28px, 4vw, 44px)',
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: '20px',
    marginTop: '8px',
  },
  localDesc: {
    fontSize: '16px',
    color: 'rgba(255,255,255,0.85)',
    lineHeight: '1.8',
    marginBottom: '16px',
  },
  localBtn: {
    display: 'inline-block',
    marginTop: '8px',
    backgroundColor: '#D72638',
    color: '#ffffff',
    padding: '14px 32px',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '16px',
  },
  localVisual: {
    flex: '1',
    minWidth: '260px',
    display: 'flex',
    justifyContent: 'center',
  },
  localIconBox: {
    textAlign: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: '20px',
    padding: '60px 40px',
    width: '100%',
    maxWidth: '360px',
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

export default About