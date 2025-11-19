import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaUpload, FaSearch, FaTshirt, FaShoppingCart } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function HowItWorks() {
  const steps = [
    {
      number: 1,
      icon: <FaUpload />,
      title: 'Upload Your Photo',
      description: 'Take or upload a clear, full-body photo of yourself. Our AI will analyze your body measurements for accurate fitting.'
    },
    {
      number: 2,
      icon: <FaSearch />,
      title: 'Browse Collections',
      description: 'Explore thousands of outfits from top brands and designers. Filter by style, occasion, color, and more.'
    },
    {
      number: 3,
      icon: <FaTshirt />,
      title: 'Virtual Try-On',
      description: 'See how clothes look on you instantly with our AI technology. Try different sizes, colors, and styles in seconds.'
    },
    {
      number: 4,
      icon: <FaShoppingCart />,
      title: 'Shop with Confidence',
      description: 'Make informed decisions and purchase items you love. Enjoy hassle-free returns if needed.'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="py-5 my-5">
        <Container>
          <h1 className="section-title">How It Works</h1>
          <p className="section-subtitle">
            Experience seamless virtual try-on in four simple steps
          </p>
        </Container>
      </section>

      {/* Steps Section */}
      <section className="pb-5">
        <Container>
          <Row className="steps-container">
            {steps.map((step, index) => (
              <Col lg={3} md={6} key={step.number} className="mb-5">
                <div className="step-item">
                  <div className="step-number">
                    {step.number}
                  </div>
                  <div style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
                    {step.icon}
                  </div>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Technology Section */}
      <section className="py-5 my-5" style={{ background: 'var(--white-color)' }}>
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4">
              <h2 className="mb-4">Powered by Advanced AI Technology</h2>
              <p className="mb-3">
                Our virtual try-on platform uses state-of-the-art artificial intelligence and computer
                vision algorithms to provide you with the most realistic and accurate fitting experience.
              </p>
              <p className="mb-3">
                The technology analyzes your body shape, measurements, and proportions to virtually
                drape clothes on your image with incredible precision. It accounts for fabric properties,
                fit, and movement to show you exactly how garments will look and fit.
              </p>
              <p>
                All processing happens securely in the cloud, and your images are encrypted and never
                shared with third parties. Privacy and security are our top priorities.
              </p>
            </Col>
            <Col lg={6} className="mb-4">
              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop"
                alt="AI Technology"
                style={{
                  width: '100%',
                  borderRadius: 'var(--border-radius)',
                  boxShadow: 'var(--shadow-md)'
                }}
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Benefits Section */}
      <section className="py-5 my-5">
        <Container>
          <h2 className="section-title">Benefits of Virtual Try-On</h2>
          <p className="section-subtitle">
            Why millions of shoppers trust VirtualDress
          </p>
          <Row className="mt-5">
            <Col lg={4} md={6} className="mb-4">
              <div className="feature-card">
                <h3>Reduce Returns</h3>
                <p>
                  See how clothes fit before buying, reducing the likelihood of returns by up to 40%.
                  Save time, money, and reduce environmental impact.
                </p>
              </div>
            </Col>
            <Col lg={4} md={6} className="mb-4">
              <div className="feature-card">
                <h3>Save Time</h3>
                <p>
                  Try on dozens of outfits in minutes without visiting stores or waiting for deliveries.
                  Shop whenever and wherever you want.
                </p>
              </div>
            </Col>
            <Col lg={4} md={6} className="mb-4">
              <div className="feature-card">
                <h3>Better Decisions</h3>
                <p>
                  Make confident purchasing decisions with realistic previews. Compare different
                  styles and colors side by side.
                </p>
              </div>
            </Col>
            <Col lg={4} md={6} className="mb-4">
              <div className="feature-card">
                <h3>Size Accuracy</h3>
                <p>
                  Our AI recommends the perfect size based on your measurements, eliminating
                  guesswork from online shopping.
                </p>
              </div>
            </Col>
            <Col lg={4} md={6} className="mb-4">
              <div className="feature-card">
                <h3>Try Everything</h3>
                <p>
                  Experiment with bold styles you might not normally try in store. Discover
                  your perfect look risk-free.
                </p>
              </div>
            </Col>
            <Col lg={4} md={6} className="mb-4">
              <div className="feature-card">
                <h3>Eco-Friendly</h3>
                <p>
                  Reduce carbon footprint from returns and shipping. Virtual try-on is better
                  for the environment.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-5 my-5" style={{ background: 'var(--bg-color)' }}>
        <Container>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <Row className="mt-5">
            <Col lg={6} className="mb-4">
              <div className="about-content">
                <h4>Is my photo secure?</h4>
                <p>
                  Yes! All photos are encrypted and stored securely. We never share your images
                  with third parties, and you can delete them anytime.
                </p>
              </div>
            </Col>
            <Col lg={6} className="mb-4">
              <div className="about-content">
                <h4>How accurate is the virtual try-on?</h4>
                <p>
                  Our AI technology provides 95%+ accuracy in fit prediction. The more information
                  you provide, the more accurate the results.
                </p>
              </div>
            </Col>
            <Col lg={6} className="mb-4">
              <div className="about-content">
                <h4>What photo should I upload?</h4>
                <p>
                  Upload a clear, full-body photo in good lighting. Wear fitted clothing for
                  best results. Our app provides guidelines when you upload.
                </p>
              </div>
            </Col>
            <Col lg={6} className="mb-4">
              <div className="about-content">
                <h4>Can I use this on mobile?</h4>
                <p>
                  Absolutely! Our platform is fully responsive and works on all devices -
                  smartphones, tablets, and desktops.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 my-5" style={{ background: 'var(--gradient-primary)', color: 'var(--white-color)' }}>
        <Container className="text-center">
          <h2 className="mb-4">Ready to Try It Yourself?</h2>
          <p className="mb-4" style={{ fontSize: '1.2rem' }}>
            Join our community and experience the future of fashion shopping today
          </p>
          <Button
            as={Link}
            to="/gallery"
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
            Start Virtual Try-On
          </Button>
        </Container>
      </section>
    </>
  );
}

export default HowItWorks;
