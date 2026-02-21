import React from 'react';
import '../Assets/Styles/Userfooter.css';

function Userfooter() {
  return (
    <footer className="footer">
      <div className="footer-container">
  <div className="footer-section left-section">
    <h3>TechBlog</h3>
    <p>Building better web experiences.</p>
  </div>

  <div className="footer-section quick-links">
    <h4>Quick Links</h4>
    <ul>
      <li><a href="/User-homepage">Home</a></li>
      <li><a href="/User-allposts">All Posts</a></li>
      <li><a href="/User-addposts">Add New Posts</a></li>
      <li><a href="/User-profile">Profile</a></li>
    </ul>
  </div>

  <div className="footer-section connect-section">
    <h4>Connect</h4>
    <ul className="social-icons">
      <li><a href="#"><img src={require('../Assets/Images/facebook.png')} alt="Facebook" className="social-icon-small" /></a></li>
      <li><a href="#"><img src={require('../Assets/Images/Instagram.jpg')} alt="Instagram" className="social-icon-small" /></a></li>
      <li><a href="#"><img src={require('../Assets/Images/Twitter.png')} alt="Twitter" className="social-icon-small" /></a></li>
    </ul>
  </div>
</div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} My Website. All rights reserved.
      </div>
    </footer>
  );
}

export default Userfooter;
