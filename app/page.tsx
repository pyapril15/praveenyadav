"use client"

import { useEffect, useState } from "react"

const portfolioUrl = "https://portfolio.praveenyadav.in"
const blogUrl = "https://blog.praveenyadav.in"

const projects = [
  {
    category: "MOBILE APP | FLUTTER, FIREBASE",
    title: "Minati Crypto Payment App",
    description:
      "Developed a secure mobile payment application for cryptocurrency transactions with real-time market data feeds and streamlined processing.",
  },
  {
    category: "MOBILE APP | FLUTTER",
    title: "NoteIt Android App",
    description:
      "Created a cross-platform note-taking mobile application featuring cloud synchronization and reliable offline access.",
  },
  {
    category: "DESKTOP APP | PYTHON, TKINTER",
    title: "Offline Dictionary Application",
    description:
      "Engineered a fast desktop word-lookup tool combining natural language processing features with full offline dictionary support.",
  },
]

const articles = [
  {
    category: "FULL STACK",
    title: "Building Real-Time Crypto Interfaces with React & Flutter",
    summary:
      "Notes from integrating live market data feeds and secure payment flows into responsive web and mobile apps.",
  },
  {
    category: "MOBILE DEV",
    title: "Offline-First Architecture in Flutter Apps",
    summary: "Lessons learned from building cloud sync and local storage for NoteIt.",
  },
  {
    category: "PYTHON",
    title: "Combining NLP with Tkinter for Fast Desktop Tools",
    summary: "How to pair lightweight natural language processing with an offline dictionary backend.",
  },
]

function NavigationLinks({ onClick }: { onClick?: () => void }) {
  return (
    <>
      <a href="#about" onClick={onClick}>About</a>
      <a href={portfolioUrl} onClick={onClick}>Work</a>
      <a href={blogUrl} onClick={onClick}>Blog</a>
      <a href="#contact" onClick={onClick}>Contact</a>
    </>
  )
}

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const closeMobileMenu = () => setMobileMenuOpen(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in")
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1, rootMargin: "0px 0px -80px 0px" })

    document.querySelectorAll(".animate-on-scroll").forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header>
        <div className="container">
          <nav aria-label="Main navigation">
            <a className="logo" href="#about">PRAVEEN YADAV</a>
            <div className="nav-links"><NavigationLinks /></div>
            <button
              className="mobile-menu-btn"
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {mobileMenuOpen ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></> : <><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>}
              </svg>
            </button>
            <div className="social-icons desktop-only">
              <a href="https://linkedin.com/in/praveenyadavme" aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a>
              <a href="https://github.com/pyapril15" aria-label="GitHub" target="_blank" rel="noreferrer">gh</a>
            </div>
          </nav>
        </div>
        {mobileMenuOpen && <div className="mobile-menu"><div className="mobile-menu-links"><NavigationLinks onClick={closeMobileMenu} /><div className="mobile-menu-social"><a href="https://linkedin.com/in/praveenyadavme" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/pyapril15" target="_blank" rel="noreferrer">GitHub</a></div></div></div>}
      </header>

      <main>
        <section id="about" className="hero animate-on-scroll">
          <div className="container">
            <div className="hero-layout">
              <div className="hero-vertical-name">PYAPRIL15</div>
              <div className="hero-content-wrapper">
                <div className="hero-image-container animate-on-scroll">
                  <div className="hero-image-bg" />
                  <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/praveen_yadav.png-paX3Oim3wFQFMx8XIZKhW86yOdPhR6.webp" alt="Portrait of Praveen Yadav" className="hero-image" />
                </div>
                <div className="hero-content">
                  <span className="hero-role">Full Stack Developer &amp; MCA Student</span>
                  <div className="hero-location">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                    Varanasi, Uttar Pradesh, India
                  </div>
                  <p className="hero-bio">I build responsive web interfaces, cross-platform mobile apps, and Python-powered tools with clean engineering. Currently pursuing my MCA at Lovely Professional University.</p>
                  <span className="availability-badge"><span aria-hidden="true" />AVAILABLE FOR INTERNSHIPS &amp; PROJECTS</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee-wrapper" aria-label="Full stack and mobile development. Let's build something amazing. Available for new projects.">
          <div className="marquee-content" aria-hidden="true">
            {[0, 1].map((copy) => <div className="marquee-text" key={copy}><span>FULL STACK &amp; MOBILE DEVELOPMENT</span><span className="marquee-dot">•</span><span>LET&apos;S BUILD SOMETHING AMAZING</span><span className="marquee-dot">•</span><span>AVAILABLE FOR NEW PROJECTS</span><span className="marquee-dot">•</span></div>)}
          </div>
        </div>

        <section id="work" className="section">
          <div className="container">
            <div className="section-header animate-on-scroll"><h2 className="section-title">Featured Work</h2><a href={portfolioUrl} className="view-all" target="_blank" rel="noreferrer">View All</a></div>
            <div className="grid">
              {projects.map((project) => <article className="card animate-on-scroll" key={project.title}><div className="card-content"><span className="card-tag">{project.category}</span><h3 className="card-title">{project.title}</h3><p className="card-desc">{project.description}</p></div></article>)}
            </div>
          </div>
        </section>

        <section id="blog" className="section blog-section">
          <div className="container">
            <div className="section-header animate-on-scroll"><h2 className="section-title">Latest Articles</h2><a href={blogUrl} className="view-all" target="_blank" rel="noreferrer">View All</a></div>
            <div className="grid">
              {articles.map((article) => <article className="card animate-on-scroll" key={article.title}><div className="card-content"><span className="card-tag">{article.category}</span><div className="blog-date">Coming Soon</div><h3 className="card-title">{article.title}</h3><p className="card-desc">{article.summary}</p><a href={blogUrl} className="read-more" target="_blank" rel="noreferrer">Read More →</a></div></article>)}
            </div>
          </div>
        </section>

        <section className="newsletter animate-on-scroll">
          <div className="container"><div className="newsletter-inner"><h2>Stay Updated</h2><p>Get notes on full stack development, mobile apps, and Python engineering delivered to your inbox.</p><form className="form-group" onSubmit={(event) => event.preventDefault()}><input type="email" placeholder="Enter your email" aria-label="Email address" required /><button type="submit" className="btn-subscribe">Subscribe</button></form></div></div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container">
            <div className="contact-wrapper animate-on-scroll">
              <div className="contact-info"><h2 className="section-title">Let&apos;s Work Together</h2><p className="contact-desc">I&apos;m always open to internships, freelance projects, and engineering opportunities. Feel free to reach out.</p>
                <div className="contact-details">
                  <a className="contact-item" href="mailto:praveen885127@gmail.com"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 7 10-7" /></svg><span>praveen885127@gmail.com</span></a>
                  <div className="contact-item"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg><span>Varanasi, Uttar Pradesh, India</span></div>
                  <a className="contact-item" href="https://linkedin.com/in/praveenyadavme" target="_blank" rel="noreferrer">linkedin.com/in/praveenyadavme</a>
                  <a className="contact-item" href="https://github.com/pyapril15" target="_blank" rel="noreferrer">github.com/pyapril15</a>
                </div>
              </div>
              <form className="contact-form" action="mailto:praveen885127@gmail.com" method="post" encType="text/plain">
                <div className="form-row"><div className="form-field"><label htmlFor="name">Name</label><input type="text" id="name" name="name" placeholder="Your name" autoComplete="name" required /></div><div className="form-field"><label htmlFor="email">Email</label><input type="email" id="email" name="email" placeholder="your@email.com" autoComplete="email" required /></div></div>
                <div className="form-field"><label htmlFor="subject">Subject</label><input type="text" id="subject" name="subject" placeholder="What&apos;s this about?" required /></div>
                <div className="form-field"><label htmlFor="message">Message</label><textarea id="message" name="message" rows={5} placeholder="Tell me more..." required /></div>
                <button type="submit" className="btn-submit">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container"><div className="footer-grid"><a className="logo" href="#about">PRAVEEN YADAV</a><div className="footer-content"><nav className="footer-nav" aria-label="Footer navigation"><NavigationLinks /></nav><div className="social-icons"><a href="https://linkedin.com/in/praveenyadavme" aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a><a href="https://github.com/pyapril15" aria-label="GitHub" target="_blank" rel="noreferrer">gh</a></div></div></div><div className="copyright">© 2026 Praveen Yadav. All rights reserved.</div></div>
      </footer>
    </>
  )
}
