import { Container, Row, Col, Form, Button } from 'react-bootstrap';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Add form submission logic here
    alert('Message sent successfully!');
  };

  return (
    <section id="contact" className="section-padding" style={{ backgroundColor: 'var(--card-bg)' }}>
      <Container>
        <div data-aos="fade-up" className="text-center mb-5">
          <h2 className="section-title">Get In Touch</h2>
          <p className="text-secondary mt-4 max-w-2xl mx-auto" style={{ maxWidth: '600px' }}>
            Have a project in mind or just want to say hi? Feel free to reach out. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </div>

        <Row className="g-5">
          <Col lg={5} data-aos="fade-right">
            <div className="contact-info h-100 p-5 rounded-4 border" style={{ backgroundColor: 'var(--bg-color)', borderColor: 'var(--border-color)' }}>
              <h3 className="fw-bold mb-4 fs-4">Contact Information</h3>
              
              <div className="d-flex align-items-center mb-4">
                <div 
                  className="icon-box d-flex align-items-center justify-content-center rounded-circle me-3"
                  style={{ width: '50px', height: '50px', backgroundColor: 'var(--primary-color)15', color: 'var(--primary-color)' }}
                >
                  <i className="ri-mail-send-line fs-4"></i>
                </div>
                <div>
                  <p className="text-secondary mb-0 fw-medium">Email Me</p>
                  <a href="mailto:hello@yash.dev" className="text-decoration-none fw-medium" style={{ color: 'var(--text-primary)' }}>hello@yash.dev</a>
                </div>
              </div>

              <div className="d-flex align-items-center mb-5">
                <div 
                  className="icon-box d-flex align-items-center justify-content-center rounded-circle me-3"
                  style={{ width: '50px', height: '50px', backgroundColor: 'var(--primary-color)15', color: 'var(--primary-color)' }}
                >
                  <i className="ri-map-pin-line fs-4"></i>
                </div>
                <div>
                  <p className="text-secondary mb-0 fw-medium">Location</p>
                  <p className="mb-0 fw-medium" style={{ color: 'var(--text-primary)' }}>India</p>
                </div>
              </div>

              <h4 className="fw-bold mb-4 fs-5 border-top pt-4" style={{ borderColor: 'var(--border-color)' }}>Social Profiles</h4>
              <div className="d-flex gap-3">
                <a 
                  href="#" 
                  className="social-icon text-decoration-none d-flex align-items-center justify-content-center rounded-circle hover-up border"
                  style={{ width: '45px', height: '45px', color: 'var(--text-primary)', backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}
                >
                  <i className="ri-github-fill fs-5"></i>
                </a>
                <a 
                  href="#" 
                  className="social-icon text-decoration-none d-flex align-items-center justify-content-center rounded-circle hover-up border"
                  style={{ width: '45px', height: '45px', color: 'var(--text-primary)', backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}
                >
                  <i className="ri-linkedin-fill fs-5"></i>
                </a>
                <a 
                  href="#" 
                  className="social-icon text-decoration-none d-flex align-items-center justify-content-center rounded-circle hover-up border"
                  style={{ width: '45px', height: '45px', color: 'var(--text-primary)', backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}
                >
                  <i className="ri-twitter-x-line fs-5"></i>
                </a>
              </div>
            </div>
          </Col>

          <Col lg={7} data-aos="fade-left">
            <div className="contact-form p-5 rounded-4 border h-100" style={{ backgroundColor: 'var(--bg-color)', borderColor: 'var(--border-color)' }}>
              <h3 className="fw-bold mb-4 fs-4">Send a Message</h3>
              <Form onSubmit={handleSubmit}>
                <Row className="g-4">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-secondary fw-medium">Your Name</Form.Label>
                      <Form.Control 
                        type="text" 
                        placeholder="John Doe" 
                        required 
                        className="py-3 px-4 border shadow-none"
                        style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-secondary fw-medium">Your Email</Form.Label>
                      <Form.Control 
                        type="email" 
                        placeholder="john@example.com" 
                        required 
                        className="py-3 px-4 border shadow-none"
                        style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Form.Group>
                      <Form.Label className="text-secondary fw-medium">Subject</Form.Label>
                      <Form.Control 
                        type="text" 
                        placeholder="Project Inquiry" 
                        required 
                        className="py-3 px-4 border shadow-none"
                        style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Form.Group>
                      <Form.Label className="text-secondary fw-medium">Message</Form.Label>
                      <Form.Control 
                        as="textarea" 
                        rows={5} 
                        placeholder="Hello Yash, I would like to discuss..." 
                        required 
                        className="py-3 px-4 border shadow-none"
                        style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Button type="submit" className="btn-primary-custom w-100 py-3 fw-bold fs-6">
                      Send Message <i className="ri-send-plane-fill ms-2"></i>
                    </Button>
                  </Col>
                </Row>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
