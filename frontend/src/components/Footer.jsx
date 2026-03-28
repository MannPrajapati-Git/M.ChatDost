import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Left - Logo */}
        <div className="footer-left">
          <span className="footer-brand">M.ChatDost</span>
        </div>

        {/* Center - Copyright */}
        <div className="footer-center">
          <p>© {new Date().getFullYear()} M.ChatDost — All rights reserved.</p>
        </div>

        {/* Right - Social Media */}
        <div className="footer-right">
          <a href="https://www.instagram.com/mannprajapati.ai?utm_source=ig_web_button_share_sheet&igsh=MTN1YnRvamRoOHI0Mg==" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://www.linkedin.com/in/prajapatimann2502" target="_blank" rel="noreferrer">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </footer>
  );
}
