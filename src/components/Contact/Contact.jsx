import React, { useState } from 'react'
import { hero } from '../../data/portfolio'
import styles from './Contact.module.css'

function Contact() {
  const [copied, setCopied] = useState(false)

  function copyEmail() {
    navigator.clipboard.writeText('devapriyan1723@gmail.com').then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section id="contact" className="section" data-testid="contact-section">
      <div className={styles.header}>
        <p
          className="pixel-text"
          style={{ color: 'var(--rpg-text-muted)', fontSize: '0.55rem', letterSpacing: '0.3em' }}
        >
          SEND A RAVEN
        </p>
        <h2 className="rpg-title" style={{ fontSize: 'clamp(1.4rem, 4vw, 2.2rem)' }}>
          The Tavern
        </h2>
        <p className={styles.subtext}>
          Ready to collaborate on your next quest? Send a message.
        </p>
      </div>

      <div className={styles.inn} data-testid="contact-inn">
        {/* Innkeeper message */}
        <div className={styles.innkeeper}>
          <span className={styles.innkeeperIcon}>🧙‍♂️</span>
          <div className={styles.speechBubble} data-testid="speech-bubble">
            <p>
              Ah, a traveller! Welcome to the Tavern. Whether it's a new quest or
              an alliance, I'm always ready to hear your proposal.
              Reach me through the magic scrolls below.
            </p>
          </div>
        </div>

        {/* Contact cards */}
        <div className={styles.cards}>
          {/* Email */}
          <div className={styles.contactCard} data-testid="email-card">
            <span className={styles.contactIcon}>📜</span>
            <div>
              <span className={styles.contactLabel}>Magic Scroll (Email)</span>
              <p className={styles.contactValue}>devapriyan1723@gmail.com</p>
            </div>
            <button
              className="rpg-btn"
              onClick={copyEmail}
              data-testid="copy-email-btn"
              style={{ marginLeft: 'auto' }}
            >
              {copied ? '✓ Copied!' : '📋 Copy'}
            </button>
          </div>

          {/* GitHub */}
          <div className={styles.contactCard} data-testid="github-card">
            <span className={styles.contactIcon}>⚔️</span>
            <div>
              <span className={styles.contactLabel}>Quest Archive (GitHub)</span>
              <p className={styles.contactValue}>github.com/DevaPriyan17</p>
            </div>
            <a
              href={hero.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rpg-btn rpg-btn-gold"
              data-testid="github-contact-link"
              style={{ marginLeft: 'auto' }}
            >
              ⚔️ Visit
            </a>
          </div>
        </div>

        {/* LinkedIn placeholder */}
        <div className={styles.placeholder} data-testid="linkedin-placeholder">
          <span className="pixel-text" style={{ fontSize: '0.5rem', color: 'var(--rpg-text-muted)', letterSpacing: '0.15em' }}>
            🔗 LINKEDIN — COMING SOON
          </span>
        </div>
      </div>

      {/* Footer */}
      <footer className={styles.footer} data-testid="footer">
        <p className="pixel-text" style={{ fontSize: '0.5rem', color: 'var(--rpg-text-muted)', letterSpacing: '0.15em' }}>
          ⚔️ CRAFTED BY DEVAPRIYAN S · {new Date().getFullYear()} ⚔️
        </p>
      </footer>
    </section>
  )
}

export default Contact
