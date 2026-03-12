import { Container, Row, Col } from 'react-bootstrap';

const Experience = () => {
  const experiences = [
    {
      company: 'Kombee Technologies Pvt Ltd',
      role: 'MERN Stack Developer Intern',
      duration: 'Present',
      description: 'Building modern and scalable projects using React, Next.js, and integrating various Headless CMS solutions.',
      achievements: [
        'Developed interactive user interfaces with React and Bootstrap/Tailwind CSS.',
        'Integrated Sanity and Contentstack CMS for dynamic content management.',
        'Collaborated with the team to optimize application performance and core vitals.'
      ]
    }
  ];

  return (
    <section id="experience" className="section-padding">
      <Container>
        <div data-aos="fade-up" className="text-center mb-5">
          <h2 className="section-title">Work Experience</h2>
        </div>

        <Row className="justify-content-center mt-5">
          <Col lg={8}>
            <div className="timeline position-relative">
              {experiences.map((exp, index) => (
                <div key={index} className="timeline-item position-relative ps-5 pb-5" data-aos="fade-up" data-aos-delay={index * 100}>
                  {/* Timeline Line */}
                  <div 
                    className="position-absolute h-100" 
                    style={{ 
                      left: '11px', 
                      top: '0', 
                      width: '2px', 
                      backgroundColor: 'var(--border-color)',
                      zIndex: 0
                    }}
                  ></div>
                  
                  {/* Timeline Dot */}
                  <div 
                    className="position-absolute rounded-circle shadow-sm"
                    style={{
                      left: '0',
                      top: '0',
                      width: '24px',
                      height: '24px',
                      backgroundColor: 'var(--primary-color)',
                      border: '4px solid var(--bg-color)',
                      zIndex: 1
                    }}
                  ></div>

                  <div className="content bg-card p-4 rounded-4 shadow-sm hover-up border" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color) !important' }}>
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3">
                      <div>
                        <h4 className="fw-bold mb-1 fs-5">{exp.role}</h4>
                        <h5 className="text-primary fs-6 mb-0" style={{ color: 'var(--primary-color) !important' }}>
                          <i className="ri-building-line me-2"></i>{exp.company}
                        </h5>
                      </div>
                      <span className="badge rounded-pill align-self-start align-self-md-center mt-3 mt-md-0 px-3 py-2 fw-medium" style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                        {exp.duration}
                      </span>
                    </div>
                    
                    <p className="text-secondary mt-3">
                      {exp.description}
                    </p>

                    <ul className="text-secondary mt-3 mb-0 ps-3">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="mb-2">{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Experience;
