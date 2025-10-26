import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <img src="/public/logo.webp" alt="Company Logo" className="company-logo" />
        </div>
        <div className="footer-social">
          <a href="#" className="social-icon"><img src="/public/whats.png" alt="WhatsApp" /></a>
          <a href="#" className="social-icon"><img src="/public/ig.png" alt="Instagram" /></a>
          <a href="#" className="social-icon"><img src="/public/fb.jpeg" alt="Facebook" /></a>
          <a href="#" className="social-icon"><img src="/public/linkedin.png" alt="LinkedIn" /></a>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} Your Company. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
