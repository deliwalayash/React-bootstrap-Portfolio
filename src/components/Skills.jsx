import { Container, Row, Col, Card } from 'react-bootstrap';

const Skills = () => {
  const defaultSkills = [
    { name: 'HTML5', icon: 'ri-html5-fill', color: '#E34F26' },
    { name: 'CSS3', icon: 'ri-css3-fill', color: '#1572B6' },
    { name: 'JavaScript', icon: 'ri-javascript-fill', color: '#F7DF1E' },
    { name: 'React', icon: 'ri-reactjs-fill', color: '#61DAFB' },
    { name: 'Next.js', icon: 'ri-terminal-window-line', color: 'var(--text-color)' },
    { name: 'Node.js', icon: 'ri-nodejs-line', color: '#339933' },
    { name: 'MongoDB', icon: 'ri-database-2-fill', color: '#47A248' },
    { name: 'Bootstrap', icon: 'ri-bootstrap-fill', color: '#7952B3' },
    { name: 'Sanity CMS', icon: 'ri-layout-masonry-fill', color: '#F03E2F' },
  ];

  return (
    <section id="skills" className="section-padding">
      <Container>
        <div data-aos="fade-up" className="text-center mb-5">
          <h2 className="section-title">Technical Skills</h2>
          <p className="text-secondary mt-4 max-w-2xl mx-auto" style={{ maxWidth: '600px' }}>
            Here are the technologies I work with to bring ideas to life. I continuously learn and adapt to new tools to deliver the best solutions.
          </p>
        </div>
        
        <Row className="g-4 justify-content-center mt-4">
          {defaultSkills.map((skill, index) => (
            <Col lg={2} md={3} sm={4} xs={6} key={index} data-aos="zoom-in" data-aos-delay={index * 100}>
              <Card 
                className="h-100 text-center border-0 shadow-sm hover-up p-4"
                style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px' }}
              >
                <Card.Body className="d-flex flex-column align-items-center justify-content-center p-0">
                  <div 
                    className="icon-wrapper mb-3 d-flex align-items-center justify-content-center rounded-circle"
                    style={{ 
                      width: '60px', 
                      height: '60px', 
                      backgroundColor: `${skill.color}15`,
                      color: skill.color
                    }}
                  >
                    <i className={`${skill.icon} fs-1`}></i>
                  </div>
                  <h5 className="mb-0 fs-6 fw-bold">{skill.name}</h5>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;
