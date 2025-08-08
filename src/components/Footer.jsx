import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="explore">
        <h4>Explore</h4>
        <a href="#">Home</a>
        <a href="#">Questions</a>
        <a href="#">Articles</a>
        <a href="#">Tutorials</a>
      </div>
      <div className="support">
        <h4>Support</h4>
        <a href="#">FAQs</a>
        <a href="#">Help</a>
        <a href="#">Contact Us</a>
      </div>
      <div className="stay-connected">
        <h4>Stay connected</h4>
        <div className="social-icons">
          {/* Include icons for Facebook, Twitter, Instagram */}
        </div>
      </div>
      <div className="copyright">
        DEV@Deakin 2022. Privacy Policy | Terms | Code of Conduct
      </div>
    </footer>
  );
}