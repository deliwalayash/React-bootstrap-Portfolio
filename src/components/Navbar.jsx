import { useState, useEffect } from 'react';
import { Navbar as BsNavbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-scroll';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Ensure dark mode since we're strictly dark theme now
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <BsNavbar 
      expand="lg" 
      fixed="top"
      className={`transition-all duration-300 ${isScrolled ? 'shadow-sm py-2' : 'py-3'}`}
      style={{
        backgroundColor: 'var(--nav-bg)',
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${isScrolled ? 'var(--border-color)' : 'transparent'}`
      }}
    >
      <Container>
        <BsNavbar.Brand href="#home" className="fw-bold fs-4" style={{ color: 'var(--primary-color)' }}>
          Yash.<span style={{ color: 'var(--text-primary)' }}>dev</span>
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" className="border-0 shadow-none">
          <i className="ri-menu-3-line fs-2" style={{ color: 'var(--text-primary)' }}></i>
        </BsNavbar.Toggle>
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center gap-2 gap-lg-4">
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <Nav.Link 
                key={item}
                as={Link} 
                to={item.toLowerCase()} 
                spy={true} 
                smooth={true} 
                offset={-70} 
                duration={500}
                className="nav-link cursor-pointer fw-medium"
                style={{ color: 'var(--text-primary)', cursor: 'pointer' }}
              >
                {item}
              </Nav.Link>
            ))}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;
