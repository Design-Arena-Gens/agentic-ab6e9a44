import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <>
      {/* Contact Header */}
      <section className="py-5 my-5">
        <Container>
          <h1 className="section-title">Get In Touch</h1>
          <p className="section-subtitle">
            Have questions? We'd love to hear from you. Send us a message!
          </p>
        </Container>
      </section>

      {/* Contact Form & Info */}
      <section className="pb-5">
        <Container>
          <Row>
            <Col lg={8} className="mb-4">
              <div className="contact-form">
                <h3 className="mb-4">Send Us a Message</h3>
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label>Your Name *</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          style={{ borderRadius: 'var(--border-radius)' }}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label>Your Email *</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          style={{ borderRadius: 'var(--border-radius)' }}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label>Subject *</Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help you?"
                      required
                      style={{ borderRadius: 'var(--border-radius)' }}
                    />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label>Message *</Form.Label>
                    <Form.Control
                      as="textarea"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="Tell us more about your inquiry..."
                      required
                      style={{ borderRadius: 'var(--border-radius)' }}
                    />
                  </Form.Group>
                  <Button type="submit" className="btn-primary-custom" size="lg">
                    Send Message
                  </Button>
                </Form>
              </div>
            </Col>

            <Col lg={4} className="mb-4">
              <div className="contact-form" style={{ height: 'auto' }}>
                <h3 className="mb-4">Contact Information</h3>

                <div className="mb-4">
                  <div className="d-flex align-items-start mb-3">
                    <FaMapMarkerAlt style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginRight: '15px', marginTop: '5px' }} />
                    <div>
                      <h5>Address</h5>
                      <p style={{ color: '#636e72', marginBottom: 0 }}>
                        123 Fashion Avenue<br />
                        New York, NY 10001<br />
                        United States
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="d-flex align-items-start mb-3">
                    <FaPhone style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginRight: '15px', marginTop: '5px' }} />
                    <div>
                      <h5>Phone</h5>
                      <p style={{ color: '#636e72', marginBottom: 0 }}>
                        +1 (555) 123-4567<br />
                        +1 (555) 987-6543
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="d-flex align-items-start mb-3">
                    <FaEnvelope style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginRight: '15px', marginTop: '5px' }} />
                    <div>
                      <h5>Email</h5>
                      <p style={{ color: '#636e72', marginBottom: 0 }}>
                        info@virtualdress.com<br />
                        support@virtualdress.com
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="d-flex align-items-start mb-3">
                    <FaClock style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginRight: '15px', marginTop: '5px' }} />
                    <div>
                      <h5>Business Hours</h5>
                      <p style={{ color: '#636e72', marginBottom: 0 }}>
                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 4:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Map Section */}
      <section className="py-5" style={{ background: 'var(--bg-color)' }}>
        <Container>
          <Row>
            <Col>
              <div style={{
                background: 'var(--white-color)',
                borderRadius: 'var(--border-radius)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-md)',
                height: '400px'
              }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976373946229!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="VirtualDress Location"
                ></iframe>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FAQ Quick Links */}
      <section className="py-5 my-5">
        <Container>
          <h2 className="section-title">Need Quick Answers?</h2>
          <p className="section-subtitle">
            Check out our frequently asked questions or explore how our platform works
          </p>
          <div className="text-center mt-4">
            <Button
              href="/how-it-works"
              variant="outline-primary"
              size="lg"
              style={{
                marginRight: '15px',
                marginBottom: '15px',
                borderRadius: 'var(--border-radius)',
                borderWidth: '2px',
                padding: '12px 35px',
                fontWeight: '600'
              }}
            >
              How It Works
            </Button>
            <Button
              className="btn-primary-custom"
              size="lg"
              style={{ marginBottom: '15px' }}
            >
              View FAQ
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

export default Contact;
