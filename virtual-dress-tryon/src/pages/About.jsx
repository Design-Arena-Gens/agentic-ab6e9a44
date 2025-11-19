import { Container, Row, Col } from 'react-bootstrap';
import { FaEye, FaBullseye, FaHeart } from 'react-icons/fa';

function About() {
  return (
    <>
      {/* About Hero */}
      <section className="py-5 my-5">
        <Container>
          <h1 className="section-title">About VirtualDress</h1>
          <p className="section-subtitle">
            Pioneering the future of online fashion shopping
          </p>
        </Container>
      </section>

      {/* Our Story */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop"
                alt="Our Story"
                className="about-image"
              />
            </Col>
            <Col lg={6} className="mb-4">
              <div className="about-content">
                <h2 className="mb-4">Our Story</h2>
                <p>
                  VirtualDress was founded in 2020 with a simple yet powerful vision: to revolutionize
                  the way people shop for clothes online. We recognized that one of the biggest challenges
                  in e-commerce fashion was the inability to try before you buy.
                </p>
                <p>
                  Our team of AI engineers, fashion experts, and designers came together to create
                  an innovative solution that bridges the gap between physical and online shopping.
                  Using cutting-edge artificial intelligence and computer vision technology, we've
                  made it possible to see how clothes look on you without stepping foot in a store.
                </p>
                <p>
                  Today, we're proud to serve thousands of customers worldwide, helping them make
                  confident purchasing decisions and reducing return rates for online retailers.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-5" style={{ background: 'var(--bg-color)' }}>
        <Container>
          <Row className="mt-5">
            <Col lg={4} md={6} className="mb-4">
              <div className="feature-card">
                <FaEye className="feature-icon" />
                <h3>Our Vision</h3>
                <p>
                  To become the world's leading virtual try-on platform, making online fashion
                  shopping as confident and enjoyable as in-store experiences.
                </p>
              </div>
            </Col>
            <Col lg={4} md={6} className="mb-4">
              <div className="feature-card">
                <FaBullseye className="feature-icon" />
                <h3>Our Mission</h3>
                <p>
                  To empower shoppers with technology that eliminates uncertainty, reduces returns,
                  and creates a more sustainable fashion industry.
                </p>
              </div>
            </Col>
            <Col lg={4} md={6} className="mb-4">
              <div className="feature-card">
                <FaHeart className="feature-icon" />
                <h3>Our Values</h3>
                <p>
                  Innovation, customer-centricity, sustainability, and privacy. We're committed
                  to delivering exceptional experiences while protecting your data.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Team Section */}
      <section className="py-5 my-5">
        <Container>
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">
            The passionate people behind VirtualDress
          </p>
          <Row className="mt-5">
            <Col lg={3} md={6} className="mb-4">
              <div className="team-member">
                <img
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&h=150&fit=crop"
                  alt="Team Member"
                />
                <h4>Sarah Johnson</h4>
                <p style={{ color: 'var(--primary-color)', fontWeight: '600' }}>CEO & Founder</p>
                <p>Fashion tech visionary with 15 years of industry experience</p>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4">
              <div className="team-member">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop"
                  alt="Team Member"
                />
                <h4>Michael Chen</h4>
                <p style={{ color: 'var(--primary-color)', fontWeight: '600' }}>CTO</p>
                <p>AI specialist leading our technology innovation</p>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4">
              <div className="team-member">
                <img
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop"
                  alt="Team Member"
                />
                <h4>Emily Rodriguez</h4>
                <p style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Head of Design</p>
                <p>Creative director with passion for user experience</p>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4">
              <div className="team-member">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
                  alt="Team Member"
                />
                <h4>David Park</h4>
                <p style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Head of Marketing</p>
                <p>Growth strategist connecting fashion with technology</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Statistics Section */}
      <section className="py-5" style={{ background: 'var(--gradient-primary)', color: 'var(--white-color)' }}>
        <Container>
          <Row className="text-center">
            <Col md={3} className="mb-4">
              <h2 style={{ fontSize: '3rem', fontWeight: '700' }}>50K+</h2>
              <p style={{ fontSize: '1.2rem' }}>Happy Customers</p>
            </Col>
            <Col md={3} className="mb-4">
              <h2 style={{ fontSize: '3rem', fontWeight: '700' }}>1M+</h2>
              <p style={{ fontSize: '1.2rem' }}>Virtual Try-Ons</p>
            </Col>
            <Col md={3} className="mb-4">
              <h2 style={{ fontSize: '3rem', fontWeight: '700' }}>200+</h2>
              <p style={{ fontSize: '1.2rem' }}>Brand Partners</p>
            </Col>
            <Col md={3} className="mb-4">
              <h2 style={{ fontSize: '3rem', fontWeight: '700' }}>98%</h2>
              <p style={{ fontSize: '1.2rem' }}>Satisfaction Rate</p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default About;
