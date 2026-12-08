import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Linkedin,
  Github,
  CheckCircle,
  AlertCircle,
  Copy,
  Check,
  Phone,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

const Contact = () => {
  const revealRef = useScrollReveal({ threshold: 0.12 });
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);

  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'sonalagnes.s@gmail.com';
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${contactEmail}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    if (!web3FormsKey) {
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    formData.append('access_key', web3FormsKey);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="section contact-section" id="contact" ref={revealRef}>
      <div className="container relative z-10">
        <div className="contact-card glass animate-reveal">
          <div className="contact-bg-glow"></div>

          <div className="contact-grid">
            <div className="contact-info">
              <span className="section-eyebrow">Get In Touch</span>
              <h2 className="text-h2">Let's Connect</h2>
              <p className="text-body mb-8">
                Open to AI/ML, Computer Vision, AIoT engineering collaborations, internships,
                and IEEE or startup initiatives. Let's build something impactful together.
              </p>

              <div className="contact-links">
                <div className="contact-link-row">
                  <a href={`mailto:${contactEmail}`} className="contact-link-item">
                    <div className="contact-icon-wrapper">
                      <Mail size={18} />
                    </div>
                    <span>{contactEmail}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="copy-email-btn glass"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a href="tel:+919677413220" className="contact-link-item">
                  <div className="contact-icon-wrapper">
                    <Phone size={18} />
                  </div>
                  <span>+91 96774 13220</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/sonal-agnes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-item"
                >
                  <div className="contact-icon-wrapper">
                    <Linkedin size={18} />
                  </div>
                  <span>www.linkedin.com/in/sonal-agnes</span>
                </a>

                <div className="contact-link-item">
                  <div className="contact-icon-wrapper">
                    <MapPin size={18} />
                  </div>
                  <span>Chengalpattu, Tamil Nadu, India</span>
                </div>
              </div>

              <div className="social-links mt-8">
                <a
                  href="https://www.linkedin.com/in/sonal-agnes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://github.com/sonu-agi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="form-input"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="form-input"
                    placeholder="Your email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    name="message"
                    id="message"
                    rows="4"
                    className="form-input form-textarea"
                    placeholder="Tell me about your project, role, or idea..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary w-full" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>

                {status === 'success' && (
                  <div className="contact-status contact-status-success">
                    <CheckCircle size={18} />
                    <span>Message sent successfully!</span>
                  </div>
                )}
                {status === 'mailto' && (
                  <div className="contact-status contact-status-success">
                    <CheckCircle size={18} />
                    <span>Opening your email client to send your message.</span>
                  </div>
                )}
                {status === 'error' && (
                  <div className="contact-status contact-status-error">
                    <AlertCircle size={18} />
                    <span>
                      Could not submit via form — please email{' '}
                      <a href={`mailto:${contactEmail}`} style={{ textDecoration: 'underline' }}>
                        {contactEmail}
                      </a>
                      .
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        <footer className="footer">
          <p>Sonal Agnes S • AI/ML, Computer Vision &amp; AIoT Portfolio</p>
          <p className="footer-sub">© {new Date().getFullYear()} Sonal Agnes S. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
