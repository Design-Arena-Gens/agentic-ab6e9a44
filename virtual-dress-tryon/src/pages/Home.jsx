import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaMagic, FaClock, FaMobileAlt, FaShieldAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="hero-content">
              <h1 className="hero-title">Try On Clothes Virtually</h1>
              <p className="hero-subtitle">
                Experience the future of online shopping with our AI-powered virtual try-on technology.
                See how clothes look on you before making a purchase.
              </p>
              <Button as={Link} to="/gallery" className="hero-btn">
                Explore Collections
              </Button>
            </Col>
            <Col lg={6} className="text-center">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=600&fit=crop"
                alt="Fashion Model"
                style={{
                  maxWidth: '100%',
                  borderRadius: 'var(--border-radius)',
                  boxShadow: 'var(--shadow-lg)'
                }}
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5 my-5">
        <Container>
          <h2 className="section-title">Why Choose VirtualDress?</h2>
          <p className="section-subtitle">
            Revolutionize your shopping experience with cutting-edge technology
          </p>
          <Row className="mt-5">
            <Col lg={3} md={6} className="mb-4">
              <div className="feature-card">
                <FaMagic className="feature-icon" />
                <h3>AI-Powered</h3>
                <p>
                  Advanced AI technology provides realistic virtual try-on experiences
                </p>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4">
              <div className="feature-card">
                <FaClock className="feature-icon" />
                <h3>Save Time</h3>
                <p>
                  No more trips to the store. Try on clothes from the comfort of your home
                </p>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4">
              <div className="feature-card">
                <FaMobileAlt className="feature-icon" />
                <h3>Mobile Friendly</h3>
                <p>
                  Access our platform on any device, anywhere, anytime
                </p>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4">
              <div className="feature-card">
                <FaShieldAlt className="feature-icon" />
                <h3>Privacy First</h3>
                <p>
                  Your images are secure and never shared with third parties
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Collections Section */}
      <section className="py-5 my-5" style={{ background: 'var(--white-color)' }}>
        <Container>
          <h2 className="section-title">Featured Collections</h2>
          <p className="section-subtitle">
            Discover our latest fashion trends and styles
          </p>
          <Row className="mt-5">
            <Col lg={4} md={6} className="mb-4">
              <div className="collection-item">
                <img
                  src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500&h=300&fit=crop"
                  alt="Summer Collection"
                />
                <div className="collection-content">
                  <h4>Summer Collection</h4>
                  <p>Light and breezy outfits perfect for warm weather</p>
                  <Button className="btn-primary-custom" as={Link} to="/gallery">
                    View Collection
                  </Button>
                </div>
              </div>
            </Col>
            <Col lg={4} md={6} className="mb-4">
              <div className="collection-item">
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&h=300&fit=crop"
                  alt="Formal Wear"
                />
                <div className="collection-content">
                  <h4>Formal Wear</h4>
                  <p>Elegant outfits for your professional and special occasions</p>
                  <Button className="btn-primary-custom" as={Link} to="/gallery">
                    View Collection
                  </Button>
                </div>
              </div>
            </Col>
            <Col lg={4} md={6} className="mb-4">
              <div className="collection-item">
                <img
                  src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=300&fit=crop"
                  alt="Casual Style"
                />
                <div className="collection-content">
                  <h4>Casual Style</h4>
                  <p>Comfortable everyday wear that doesn't compromise on style</p>
                  <Button className="btn-primary-custom" as={Link} to="/gallery">
                    View Collection
                  </Button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 my-5" style={{ background: 'var(--gradient-secondary)', color: 'var(--white-color)' }}>
        <Container className="text-center">
          <h2 className="mb-4">Ready to Transform Your Shopping Experience?</h2>
          <p className="mb-4" style={{ fontSize: '1.2rem' }}>
            Join thousands of satisfied customers who have discovered the future of fashion
          </p>
          <Button
            as={Link}
            to="/contact"
            size="lg"
            style={{
              background: 'var(--white-color)',
              color: 'var(--primary-color)',
              border: 'none',
              padding: '15px 40px',
              borderRadius: 'var(--border-radius)',
              fontWeight: '600'
            }}
          >
            Get Started Today
          </Button>
        </Container>
      </section>
    </>
  );
}

export default Home;
