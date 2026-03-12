import { Container, Row, Col } from 'react-bootstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { Link } from 'react-scroll';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const HeroSlider = () => {
  return (
    <section id="home" className="hero-section position-relative vh-100 w-100 d-flex align-items-center justify-content-center overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        speed={1000}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-100 h-100 position-absolute top-0 start-0 z-0"
      >
        {[1, 2, 3].map((slide) => (
          <SwiperSlide key={slide}>
            <div 
              className="w-100 h-100" 
              style={{
                background: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80') center/cover no-repeat`,
                filter: 'brightness(0.8)'
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      
      <Container className="position-relative z-1 h-100">
        <Row className="h-100 align-items-center pb-5">
          <Col lg={8} md={10} className="text-white">
            <div data-aos="fade-up" data-aos-duration="1000">
              <span className="d-block mb-3 text-uppercase tracking-wider fw-bold mt-5" style={{ color: 'var(--primary-color)', letterSpacing: '2px' }}>
                Welcome to my world
              </span>
              <h1 className="display-2 fw-bold mb-4">
                Hi, I'm <span style={{ color: 'var(--primary-color)' }}>Yash</span>
              </h1>
              <h2 className="h3 fw-light mb-4" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Full Stack Developer (MERN & Next.js)
              </h2>
              <p className="lead mb-5 max-w-2xl" style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px' }}>
                I build clean, modern, and engaging web applications with a focus on seamless user experiences and robust architectures.
              </p>
              <div className="d-flex gap-3">
                <Link 
                  to="projects" 
                  spy={true} 
                  smooth={true} 
                  offset={-70} 
                  duration={500}
                  className="btn btn-primary-custom d-inline-flex align-items-center gap-2 text-decoration-none"
                  style={{ cursor: 'pointer' }}
                >
                  View My Projects <i className="ri-arrow-right-line"></i>
                </Link>
                <Link 
                  to="contact" 
                  spy={true} 
                  smooth={true} 
                  offset={-70} 
                  duration={500}
                  className="btn btn-outline-custom text-white border-white d-inline-flex align-items-center gap-2 text-decoration-none hover-up"
                  style={{ cursor: 'pointer' }}
                >
                  Hire Me
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSlider;
