import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col md={4} className="mb-4">
            <h5>VirtualDress</h5>
            <p>
              Experience the future of fashion with our AI-powered virtual dress try-on technology.
              Try before you buy, anywhere, anytime.
            </p>
          </Col>
          <Col md={4} className="mb-4">
            <h5>Quick Links</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li className="mb-2"><a href="/">Home</a></li>
              <li className="mb-2"><a href="/about">About Us</a></li>
              <li className="mb-2"><a href="/gallery">Gallery</a></li>
              <li className="mb-2"><a href="/contact">Contact</a></li>
            </ul>
          </Col>
          <Col md={4} className="mb-4">
            <h5>Connect With Us</h5>
            <div className="social-icons">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedinIn /></a>
            </div>
            <p className="mt-3">
              Email: info@virtualdress.com<br />
              Phone: +1 (555) 123-4567
            </p>
          </Col>
        </Row>
        <Row>
          <Col className="text-center pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <p>&copy; 2024 VirtualDress. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
