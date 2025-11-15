import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-contact">
          <p className="address">ул. Рысмендиева, 7/1, Bishkek, Kyrgyzstan 720016</p>
          <div className="social-links">
            <a href="https://wa.me/996555443317" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href="tel:+996555443317" target="_blank" rel="noopener noreferrer">Телефон</a>
            <a href="https://instagram.com/familyhome_kg" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
        <p className="copyright">&copy; {currentYear} FAMILLY HOME. Since 2025.</p>
      </div>
    </footer>
  );
}

export default Footer;