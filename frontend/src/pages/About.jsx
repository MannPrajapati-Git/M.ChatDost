import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about">
      <div className="about-container glass-card">
        <div className="about-header">
          <h1 className="premium-text">About M.ChatDost</h1>
          <p>Get to know the creator behind your friendly AI buddy</p>
        </div>

        <div className="about-content">
          {/* Profile Section */}
          <div className="profile-section">
            <div className="profile-image-container">
              <img src="/me.jpeg" alt="My profile" className="profile-image" />
            </div>

            <div className="social-icons">
              <a
                href="https://www.instagram.com/mannprajapati.ai?utm_source=ig_web_button_share_sheet&igsh=MTN1YnRvamRoOHI0Mg=="
                className="social-icon"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
              >
                <svg viewBox="0 0 24 24" className="icon" role="img" aria-hidden="true">
                  <path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3Zm0-2.3c-3.9 0-7 3.1-7 7s3.1 7 7 7 7-3.1 7-7-3.1-7-7-7Zm6-1.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM12 9.1a2.9 2.9 0 1 1 0 5.8 2.9 2.9 0 0 1 0-5.8Z" fill="currentColor"/>
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Z" fill="currentColor"/>
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/prajapatimann2502"
                className="social-icon"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" className="icon" role="img" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5.001 2.5 2.5 0 0 1 0-5.001ZM3.5 9h3v12h-3V9Zm6 0h2.9v1.7h.04c.4-.8 1.5-1.9 3.3-1.9 3.5 0 4.3 2.3 4.3 5.2V21h-3v-5.4c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21h-3V9Z" fill="currentColor"/>
                </svg>
              </a>

              <a
                href="https://wa.me/917383797894?text=Hi%20there!"
                className="social-icon"
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
              >
                <svg viewBox="0 0 24 24" className="icon" role="img" aria-hidden="true">
                  <path d="M20 11.7c0 4.6-3.8 8.3-8.4 8.3-1.5 0-2.9-.4-4.1-1.1L4 21l1.2-3.3a8.2 8.2 0 0 1-1.4-4.6C3.8 8.5 7.6 4.8 12.2 4.8c4.6 0 7.8 3.7 7.8 6.9zM7.8 9.3c-.2-.5-.3-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.2-.9.8-.9 2s.9 2.3 1 2.5c.1.2 1.8 2.8 4.4 3.8.6.2 1 .3 1.4.4.6.2 1.1.2 1.6.1.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.1.1-1.3-.1-.2-.2-.2-.5-.4l-1.7-.8c-.2-.1-.4-.1-.6.1-.2.2-.7.8-.9 1-.2.2-.4.2-.6.1-.2-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.8-.2-.2 0-.4.1-.6.2-.2.4-.5.5-.7.1-.2.1-.4 0-.6l-.7-1.7z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Description Section */}
          <div className="description-section">
            <h2 className="premium-text">Hi, I'm the Creator!</h2>
            <p>
              Namaste! I'm a passionate developer who believes that AI should feel warm,
              friendly, and culturally aware. <strong>M.ChatDost</strong> was created to feel like a true
              companion that understands Hinglish — mixing Hindi and English naturally,
              just like we do every day.
            </p>
            <p>
              I built <strong>M.ChatDost</strong> with a focus on genuine, helpful responses and a smooth,
              premium experience. Whether you’re looking for help with work, learning, or just
              want a chat, M.ChatDost is here for you 24/7.
            </p>
            <p>
              Privacy and trust are core to my design philosophy. Technology should serve people, 
              not the other way around.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form glass">
          <h3 className="premium-text">Get in Touch</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for your message! I'll get back to you soon. 😊");
            e.target.reset();
          }}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required className="glass-input" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required className="glass-input" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required placeholder="Tell me your thoughts..." className="glass-input" />
            </div>
            <button type="submit" className="submit-btn gradient-btn">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}
