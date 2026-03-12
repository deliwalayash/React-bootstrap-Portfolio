import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-scroll';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer border-top pt-5 pb-4" style={{ backgroundColor: 'var(--bg-color)', borderColor: 'var(--border-color) !important' }}>
      <Container>
        <Row className="g-4 justify-content-between align-items-center mb-4">
          <Col md={4} className="text-center text-md-start">
            <a href="#home" className="text-decoration-none fw-bold fs-3" style={{ color: 'var(--text-primary)' }}>
              Yash<span style={{ color: 'var(--primary-color)' }}>.</span>
            </a>
            <p className="text-secondary mt-2 mb-0 pe-md-5">
              Turning complex problems into elegant, scalable, and user-friendly digital solutions.
            </p>
          </Col>
          
          <Col md={4} className="text-center">
            <div className="d-flex justify-content-center gap-3">
              {['Home', 'About', 'Projects', 'Contact'].map((item) => (
                <Link
                  key={item}
                  to={item.toLowerCase()}
                  spy={true}
                  smooth={true}
                  offset={-70}
                  duration={500}
                  className="text-decoration-none text-secondary hover-primary"
                  style={{ cursor: 'pointer', transition: 'color 0.3s' }}
                  onMouseOver={(e) => e.target.style.color = 'var(--primary-color)'}
                  onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
                >
                  {item}
                </Link>
              ))}
            </div>
          </Col>
          
          <Col md={4} className="text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a href="#" className="text-secondary fs-4" onMouseOver={(e) => e.target.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}><i className="ri-github-fill"></i></a>
              <a href="#" className="text-secondary fs-4" onMouseOver={(e) => e.target.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}><i className="ri-linkedin-fill"></i></a>
              <a href="#" className="text-secondary fs-4" onMouseOver={(e) => e.target.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}><i className="ri-twitter-x-line"></i></a>
            </div>
          </Col>
        </Row>
        
        <div className="text-center pt-4 border-top" style={{ borderColor: 'var(--border-color) !important' }}>
          <p className="text-secondary mb-0 small">
            &copy; {currentYear} Yash Portfolio. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
