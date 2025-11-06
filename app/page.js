export default function Home() {
  return (
    <>
      <header className="header">
        <nav className="nav container">
          <a href="#" className="logo">Nexaurro</a>
          <ul className="nav-links">
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <h1>Transform Your Digital Presence</h1>
            <p>
              Nexaurro delivers cutting-edge digital solutions that drive growth.
              From marketing to development, we make your business shine online.
            </p>
            <a href="#contact" className="cta-button">Get Started</a>
          </div>
        </section>

        <section id="services" className="services">
          <div className="container">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              Comprehensive digital solutions tailored to your business needs
            </p>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">📱</div>
                <h3>Digital Marketing</h3>
                <p>
                  Boost your online visibility with data-driven marketing strategies.
                  SEO, social media, PPC campaigns, and content marketing that converts.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon">💻</div>
                <h3>Website Development</h3>
                <p>
                  Custom websites built with modern technologies. Fast, responsive,
                  and optimized for performance across all devices.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon">🎨</div>
                <h3>UI/UX Design</h3>
                <p>
                  Beautiful, intuitive interfaces that users love. We create engaging
                  experiences that keep customers coming back.
                </p>
              </div>
              <div className="service-card">
                <div className="service-icon">💼</div>
                <h3>Business Solutions</h3>
                <p>
                  Strategic consulting and digital transformation. We help streamline
                  operations and scale your business efficiently.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="features">
          <div className="container">
            <div className="features-content">
              <div className="features-text">
                <h2>Why Choose Nexaurro?</h2>
                <p>
                  We're not just service providers – we're your digital partners.
                  With years of experience and a passion for innovation, we deliver
                  results that exceed expectations.
                </p>
                <ul className="features-list">
                  <li>Expert team with proven track record</li>
                  <li>Customized solutions for your unique needs</li>
                  <li>Agile process with fast turnaround</li>
                  <li>Transparent communication every step</li>
                  <li>Post-launch support and optimization</li>
                </ul>
              </div>
              <div className="features-visual">
                <span>Innovation Meets Excellence</span>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="container">
            <h2>Ready to Elevate Your Business?</h2>
            <p>Let's discuss how we can help you achieve your digital goals</p>
            <a href="mailto:hello@nexaurro.com" className="contact-button">Contact Us</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Nexaurro. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
