import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    plans: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, phone, service, plans, message } = formData
    const text = `Hello Hirgal Business Solution! %0AName: ${name}%0APhone: ${phone}%0AService: ${service}%0APlans: ${plans}%0AMessage: ${message}`
    window.open(`https://wa.me/252619355517?text=${text}`, '_blank')
    setSubmitted(true)
  }

  return (
    <main>

      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.badge}>Get In Touch</span>
          <h1 style={styles.heroTitle}>Contact Us</h1>
          <p style={styles.heroSub}>
            Have a cooling problem? Need a quote? We are always ready to help.
            Reach out and we will get back to you fast.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.contactCardsGrid}>

            

            <div style={{ ...styles.contactCard, borderTop: '4px solid #25D366' }}>
              <span style={styles.contactIcon}>💬</span>
              <h3 style={styles.contactCardTitle}>WhatsApp and aslo call us</h3>
              <p style={styles.contactCardText}>Message us anytime</p>
              <a href="https://wa.me/252619355517" target="_blank" rel="noreferrer" style={{ ...styles.contactLink, color: '#25D366' }}>
                +252 619-35-55-17
              </a>
              <a href="https://wa.me/252619355587" target="_blank" rel="noreferrer" style={{ ...styles.contactLink, color: '#25D366' }}>
                +252 619-35-55-87
              </a>
            </div>

            <div style={styles.contactCard}>
              <span style={styles.contactIcon}>📍</span>
              <h3 style={styles.contactCardTitle}>Location</h3>
              <p style={styles.contactCardText}>Based in</p>
              <p style={styles.contactLink}>Mogadishu, Somalia</p>
              <p style={styles.contactCardSub}>Serving all city districts</p>
            </div>

            <div style={styles.contactCard}>
              <span style={styles.contactIcon}>🕐</span>
              <h3 style={styles.contactCardTitle}>Working Hours</h3>
              <p style={styles.contactCardText}>We are here for you</p>
              <p style={styles.contactLink}>Sat - Thu: 7:30am - 5:00pm</p>
              <p style={styles.contactCardSub}>Emergency calls: 24/7</p>
            </div>

          </div>
        </div>
      </section>

      <section style={{ ...styles.section, backgroundColor: '#f5f7fa', paddingTop: '0' }}>
        <div style={styles.formContainer}>

          <div style={styles.formBox}>
            <span style={styles.sectionBadge}>Quick Quote</span>
            <h2 style={styles.formTitle}>Send Us a Message</h2>
            <p style={styles.formSub}>
              Fill in the form and we will send your message directly via WhatsApp.
            </p>

            {submitted ? (
              <div style={styles.successBox}>
                <span style={{ fontSize: '48px' }}>✅</span>
                <h3 style={styles.successTitle}>Message Sent!</h3>
                <p style={styles.successText}>
                  Your message was sent via WhatsApp. We will get back to you shortly.
                </p>
                <button
                  style={styles.resetBtn}
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({ name: '', phone: '', service: '' , plans: '', message: '' })
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div style={styles.form}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Ahmed Mohamed"
                    value={formData.name}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="e.g. +252 61 xxxxxxx"
                    value={formData.phone}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Service Needed *</label>
                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="">Select a service...</option>
                    <option value="AC Installation">AC Installation</option>
                    <option value="AC Repair and Maintenance">AC Repair and Maintenance</option>
                    <option value="Cold Storage Installation">Cold Storage Installation</option>
                    <option value="Refrigeration Repair">Refrigeration Repair</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                 <div style={styles.inputGroup}>
                  <label style={styles.label}>Plans *</label>
                  <select
                    name="plans"
                    required
                    value={formData.plans}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="">Select your plan...</option>
                    <option value="AC Installation">monthly subscription</option>
                    <option value="AC Repair and Maintenance">yearly subscription</option>
                    <option value="Cold Storage Installation">emergency service</option>
                    
                  </select>
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Message</label>
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Describe your problem or what you need..."
                    value={formData.message}
                    onChange={handleChange}
                    style={{ ...styles.input, resize: 'vertical' }}
                  />
                </div>

                <button onClick={handleSubmit} style={styles.submitBtn}>
                  💬 Send via WhatsApp
                </button>
              </div>
            )}
          </div>

          <div style={styles.sideInfo}>
            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>Why Contact Us?</h3>
              {[
                { icon: '⚡', text: 'Fast response within hours' },
                { icon: '💰', text: 'Free quotes, no obligation' },
                { icon: '🛠️', text: 'Expert advice on your problem' },
                { icon: '📅', text: 'Flexible scheduling for your business' },
                { icon: '🤝', text: 'Honest and transparent pricing' },
              ].map((item, i) => (
                <div key={i} style={styles.infoItem}>
                  <span style={styles.infoIcon}>{item.icon}</span>
                  <p style={styles.infoText}>{item.text}</p>
                </div>
              ))}
            </div>

            <div style={styles.emergencyCard}>
              <h3 style={styles.emergencyTitle}>🚨 Emergency?</h3>
              <p style={styles.emergencyText}>
                AC broken in the middle of the day? Cold storage failing?
                Do not wait — call us directly right now.
              </p>
              <a href="tel:+252619355517" style={styles.emergencyBtn}>
                📞 Call Now
              </a>
            </div>
          </div>

        </div>
      </section>

      <section style={styles.somaliSection}>
        <div style={styles.somaliContainer}>
          <h2 style={styles.somaliTitle}>Nala Soo Xiriir</h2>
          <p style={styles.somaliText}>
            Ma kuhaysataa dhibaato ku saabsan AC-gaaga ama qabowga?
            Nagala soo xiriir waxaan kuugu imaan doonaa si degdeg ah.
            Adeegyadayada waxay khuseeyaan ganacsiyada yar yar ee Muqdisho.
          </p>
          <div style={styles.somaliButtons}>
            <a href="tel:+252619355517" style={styles.btnWhite}>📞 +252 619-35-55-17</a>
            <a href="tel:+252619355587" style={styles.btnWhite}>📞 +252 619-35-55-87</a>
          </div>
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
  },
  contactCardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '24px',
  },
  contactCard: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '32px 24px',
    textAlign: 'center',
    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
    borderTop: '4px solid #0057B8',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  contactIcon: {
    fontSize: '36px',
    marginBottom: '8px',
  },
  contactCardTitle: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#111827',
  },
  contactCardText: {
    fontSize: '13px',
    color: '#888888',
  },
  contactLink: {
    fontSize: '15px',
    fontWeight: '700',
    color: '#0057B8',
    display: 'block',
  },
  contactCardSub: {
    fontSize: '13px',
    color: '#aaaaaa',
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
  formContainer: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 24px 80px',
    display: 'flex',
    gap: '40px',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  formBox: {
    flex: '1.5',
    minWidth: '300px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '40px 36px',
    boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
  },
  formTitle: {
    fontSize: '28px',
    fontWeight: '900',
    color: '#111827',
    marginBottom: '8px',
    marginTop: '8px',
  },
  formSub: {
    fontSize: '15px',
    color: '#555555',
    marginBottom: '28px',
    lineHeight: '1.6',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#333333',
  },
  input: {
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1.5px solid #e5e7eb',
    fontSize: '15px',
    outline: 'none',
    fontFamily: 'Inter, sans-serif',
    color: '#111827',
    backgroundColor: '#fafafa',
    width: '100%',
  },
  submitBtn: {
    backgroundColor: '#25D366',
    color: '#ffffff',
    padding: '14px',
    borderRadius: '8px',
    fontWeight: '800',
    fontSize: '16px',
    border: 'none',
    cursor: 'pointer',
    marginTop: '8px',
  },
  successBox: {
    textAlign: 'center',
    padding: '40px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
  },
  successTitle: {
    fontSize: '28px',
    fontWeight: '900',
    color: '#111827',
  },
  successText: {
    fontSize: '16px',
    color: '#555555',
    lineHeight: '1.6',
  },
  resetBtn: {
    marginTop: '16px',
    backgroundColor: '#0057B8',
    color: '#ffffff',
    padding: '12px 28px',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '15px',
    border: 'none',
    cursor: 'pointer',
  },
  sideInfo: {
    flex: '1',
    minWidth: '260px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '32px 28px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
  },
  infoTitle: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#111827',
    marginBottom: '20px',
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '14px',
  },
  infoIcon: {
    fontSize: '20px',
  },
  infoText: {
    fontSize: '15px',
    color: '#444444',
    fontWeight: '500',
  },
  emergencyCard: {
    backgroundColor: '#D72638',
    borderRadius: '16px',
    padding: '32px 28px',
    textAlign: 'center',
  },
  emergencyTitle: {
    fontSize: '22px',
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: '12px',
  },
  emergencyText: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.9)',
    lineHeight: '1.6',
    marginBottom: '20px',
  },
  emergencyBtn: {
    display: 'inline-block',
    backgroundColor: '#ffffff',
    color: '#D72638',
    padding: '12px 28px',
    borderRadius: '8px',
    fontWeight: '800',
    fontSize: '16px',
  },
  somaliSection: {
    background: 'linear-gradient(135deg, #003A80 0%, #0057B8 100%)',
    padding: '80px 24px',
    textAlign: 'center',
  },
  somaliContainer: {
    maxWidth: '700px',
    margin: '0 auto',
  },
  somaliTitle: {
    fontSize: 'clamp(28px, 5vw, 48px)',
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: '20px',
  },
  somaliText: {
    fontSize: '18px',
    color: 'rgba(255,255,255,0.85)',
    lineHeight: '1.8',
    marginBottom: '36px',
  },
  somaliButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  btnWhite: {
    backgroundColor: '#ffffff',
    color: '#0057B8',
    padding: '14px 28px',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '16px',
    display: 'inline-block',
  },
}

export default Contact