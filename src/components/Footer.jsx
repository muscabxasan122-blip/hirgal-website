import { Link } from 'react-router-dom'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer style={styles.footer}>

      {/* MAIN FOOTER */}
      <div style={styles.footerMain}>
        <div style={styles.container}>
          <div style={styles.footerGrid}>

            {/* BRAND COLUMN */}
            <div style={styles.brandCol}>
              <div style={styles.logo}>
                <span style={styles.logoBlue}>HIRGAL</span>
                <span style={styles.logoRed}> BUSINESS</span>
              </div>
              <p style={styles.brandDesc}>
                Mogadishu's trusted cooling experts. We provide professional 
                AC installation, repair, and cold storage solutions for 
                small businesses across the city.
              </p>
              <div style={styles.socialLinks}>
                <a href="tel:+252619355517" style={styles.socialBtn}>📞</a>
                <a href="https://wa.me/252619355517" target="_blank" rel="noreferrer" style={{ ...styles.socialBtn, backgroundColor: '#25D366' }}>💬</a>
              </div>
            </div>

            {/* SERVICES COLUMN */}
            <div style={styles.col}>
              <h4 style={styles.colTitle}>Our Services</h4>
              <ul style={styles.colList}>
                {[
                  'AC Installation',
                  'AC Repair',
                  'AC Maintenance',
                  'Cold Storage Installation',
                  'Refrigeration Repair',
                ].map((item, i) => (
                  <li key={i}>
                    <Link to="/services" style={styles.colLink}>
                      → {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* QUICK LINKS COLUMN */}
            <div style={styles.col}>
              <h4 style={styles.colTitle}>Quick Links</h4>
              <ul style={styles.colList}>
                {[
                  { label: 'Home', path: '/' },
                  { label: 'Services', path: '/services' },
                  { label: 'About Us', path: '/about' },
                  { label: 'Contact', path: '/contact' },
                ].map((item, i) => (
                  <li key={i}>
                    <Link to={item.path} style={styles.colLink}>
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT COLUMN */}
            <div style={styles.col}>
              <h4 style={styles.colTitle}>Contact Us</h4>
              <ul style={styles.contactList}>
                <li style={styles.contactItem}>
                  <span>📍</span>
                  <span>Mogadishu, Somalia</span>
                </li>
                <li style={styles.contactItem}>
                  <span>📞</span>
                  <a href="tel:+252619355517" style={styles.contactItemLink}>
                    +252 619-35-55-17
                  </a>
                </li>
                <li style={styles.contactItem}>
                  <span>📞</span>
                  <a href="tel:+252619355587" style={styles.contactItemLink}>
                    +252 619-35-55-87
                  </a>
                </li>
                <li style={styles.contactItem}>
                  <span>🕐</span>
                  <span>Sat - Thu: 8am - 8pm</span>
                </li>
                <li style={styles.contactItem}>
                  <span>🚨</span>
                  <span>Emergency: 24/7</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div style={styles.footerBottom}>
        <div style={styles.footerBottomInner}>
          <p style={styles.copyright}>
            © {currentYear} Hirgal Business Solution. All rights reserved.
          </p>
          <p style={styles.madeWith}>
            🇸🇴 Proudly serving Mogadishu
          </p>
        </div>
      </div>

    </footer>
  )
}

const styles = {
  footer: {
    backgroundColor: '#0a0f1e',
  },
  footerMain: {
    padding: '80px 24px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  footerGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '48px',
  },
  brandCol: {
    maxWidth: '300px',
  },
  logo: {
    fontSize: '22px',
    fontWeight: '900',
    letterSpacing: '1px',
    marginBottom: '16px',
  },
  logoBlue: {
    color: '#4d9fff',
  },
  logoRed: {
    color: '#D72638',
  },
  brandDesc: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.55)',
    lineHeight: '1.8',
    marginBottom: '24px',
  },
  socialLinks: {
    display: 'flex',
    gap: '12px',
  },
  socialBtn: {
    width: '42px',
    height: '42px',
    backgroundColor: '#0057B8',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    textDecoration: 'none',
  },
  col: {
    display: 'flex',
    flexDirection: 'column',
  },
  colTitle: {
    fontSize: '16px',
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: '20px',
    paddingBottom: '12px',
    borderBottom: '2px solid #D72638',
    display: 'inline-block',
  },
  colList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  colLink: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.55)',
    fontWeight: '500',
    transition: 'color 0.2s',
  },
  contactList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    fontSize: '14px',
    color: 'rgba(255,255,255,0.55)',
    lineHeight: '1.5',
  },
  contactItemLink: {
    color: 'rgba(255,255,255,0.55)',
    fontWeight: '500',
  },
  footerBottom: {
    borderTop: '1px solid rgba(255,255,255,0.08)',
    padding: '24px',
  },
  footerBottomInner: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
  },
  copyright: {
    fontSize: '13px',
    color: 'rgba(255,255,255,0.4)',
  },
  madeWith: {
    fontSize: '13px',
    color: 'rgba(255,255,255,0.4)',
  },
}

export default Footer