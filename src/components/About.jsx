import { Container, Row, Col, ProgressBar } from 'react-bootstrap';

const About = () => {
  const skills = [
    { name: 'React', value: 90 },
    { name: 'Next.js', value: 85 },
    { name: 'Node.js', value: 80 },
    { name: 'MongoDB', value: 85 },
    { name: 'CMS (Sanity/Contentstack)', value: 80 },
  ];


  return (
    <section id="about" className="section-padding" style={{ backgroundColor: 'var(--card-bg)' }}>
      <Container>
        <div data-aos="fade-up">
          <h2 className="section-title">About Me</h2>
        </div>
        
        <Row className="align-items-center mt-5">
          <Col lg={5} md={12} className="mb-5 mb-lg-0" data-aos="fade-right">
            <div className="position-relative">
              <div 
                className="position-absolute w-100 h-100 rounded-lg hover-up" 
                style={{ 
                  backgroundColor: '', 
                  top: '20px', 
                  left: '20px', 
                  zIndex: 0,
                  opacity: 0.1
                }}
              ></div>
              <img 
                src="/yash.png" 
                alt="Yash Profile" 
                className="img-fluid rounded-lg relative z-1 w-100 shadow-lg"
                style={{ zIndex: 1, position: 'relative', borderRadius: '8px' }}
              />
            </div>
          </Col>
          
          <Col lg={7} md={12} className="ps-lg-5" data-aos="fade-left">
            <h3 className="mb-4 d-inline-block border-bottom border-primary border-3 pb-2">
              MERN Stack Developer
            </h3>
            <p className="mb-4 lead fs-5 text-secondary">
              I am a passionate Full Stack Developer with extensive experience in building dynamic, responsive, and user-centric web applications.
            </p>
            <p className="mb-4 text-secondary">
              With a strong foundation in modern web technologies, I specialize in the MERN stack (MongoDB, Express.js, React, Node.js) and Next.js. My expertise extends to integrating and managing headless Content Management Systems (CMS) like Sanity and Contentstack, enabling seamless content delivery and scalable architectures.
            </p>
            
            <div className="mt-5">
              <h4 className="mb-4 fs-5 fw-bold">My Expertise</h4>
              {skills.map((skill, index) => (
                <div key={index} className="mb-4">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="fw-medium">{skill.name}</span>
                    <span className="fw-bold" style={{ color: 'var(--primary-color)' }}>{skill.value}%</span>
                  </div>
                  <ProgressBar 
                    now={skill.value} 
                    style={{ height: '8px', backgroundColor: 'var(--border-color)' }}
                  />
                  <style type="text/css">
                    {`
                      .progress-bar {
                        background-color: var(--primary-color);
                        border-radius: 4px;
                        transition: width 1.5s ease-in-out;
                      }
                    `}
                  </style>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
