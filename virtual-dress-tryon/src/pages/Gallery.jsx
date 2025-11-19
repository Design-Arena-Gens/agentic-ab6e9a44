import { Container, Row, Col, Button } from 'react-bootstrap';
import { useState } from 'react';
import { FaExpand } from 'react-icons/fa';

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'dresses', name: 'Dresses' },
    { id: 'casual', name: 'Casual' },
    { id: 'formal', name: 'Formal' },
    { id: 'accessories', name: 'Accessories' }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'dresses',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop',
      title: 'Elegant Evening Dress',
      description: 'Perfect for special occasions'
    },
    {
      id: 2,
      category: 'casual',
      image: 'https://images.unsplash.com/photo-1523359346063-d879354c0ea5?w=500&h=600&fit=crop',
      title: 'Casual Summer Outfit',
      description: 'Comfortable and stylish'
    },
    {
      id: 3,
      category: 'formal',
      image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500&h=600&fit=crop',
      title: 'Business Formal',
      description: 'Professional attire'
    },
    {
      id: 4,
      category: 'dresses',
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&h=600&fit=crop',
      title: 'Floral Dress',
      description: 'Spring collection'
    },
    {
      id: 5,
      category: 'casual',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop',
      title: 'Denim & White',
      description: 'Classic combination'
    },
    {
      id: 6,
      category: 'formal',
      image: 'https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=500&h=600&fit=crop',
      title: 'Cocktail Dress',
      description: 'Party ready'
    },
    {
      id: 7,
      category: 'accessories',
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500&h=600&fit=crop',
      title: 'Designer Handbags',
      description: 'Luxury accessories'
    },
    {
      id: 8,
      category: 'casual',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop',
      title: 'Casual Chic',
      description: 'Everyday wear'
    },
    {
      id: 9,
      category: 'dresses',
      image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=600&fit=crop',
      title: 'Maxi Dress',
      description: 'Bohemian style'
    }
  ];

  const filteredItems = selectedCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <>
      {/* Gallery Header */}
      <section className="py-5 my-5">
        <Container>
          <h1 className="section-title">Fashion Gallery</h1>
          <p className="section-subtitle">
            Explore our extensive collection of virtual try-on ready outfits
          </p>

          {/* Category Filter */}
          <div className="text-center mb-5">
            {categories.map(category => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                style={{
                  margin: '0 10px 10px 0',
                  background: selectedCategory === category.id ? 'var(--gradient-primary)' : 'var(--white-color)',
                  color: selectedCategory === category.id ? 'var(--white-color)' : 'var(--text-color)',
                  border: selectedCategory === category.id ? 'none' : '2px solid var(--primary-color)',
                  borderRadius: 'var(--border-radius)',
                  padding: '10px 30px',
                  fontWeight: '600'
                }}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </Container>
      </section>

      {/* Gallery Grid */}
      <section className="pb-5">
        <Container>
          <Row>
            {filteredItems.map(item => (
              <Col lg={4} md={6} key={item.id} className="mb-4">
                <div className="gallery-item">
                  <img src={item.image} alt={item.title} />
                  <div className="gallery-overlay">
                    <div className="gallery-overlay-content">
                      <FaExpand style={{ fontSize: '2rem', marginBottom: '10px' }} />
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                      <Button className="btn-primary-custom">Try It On</Button>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 my-5" style={{ background: 'var(--bg-color)' }}>
        <Container className="text-center">
          <h2 className="mb-4">Can't Find What You're Looking For?</h2>
          <p className="mb-4" style={{ fontSize: '1.2rem', color: '#636e72' }}>
            We're constantly adding new styles and collections. Contact us for custom requests!
          </p>
          <Button
            href="/contact"
            className="btn-primary-custom"
            size="lg"
          >
            Contact Us
          </Button>
        </Container>
      </section>
    </>
  );
}

export default Gallery;
