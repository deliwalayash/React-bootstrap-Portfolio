import { Container, Row, Col, Card } from 'react-bootstrap';

const Projects = () => {
  const projects = [
    {
      title: 'Hospital Management System',
      description: 'A comprehensive system to manage hospital operations, patient records, and appointments efficiently.',
      image: 'https://hospital-management-full-stack-proj.vercel.app/',
      tech: ['React', 'Node.js', 'MongoDB', 'Bootstrap'],
      liveDemo: '#',
      viewCode: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive personal developer portfolio built with React and Bootstrap 5.',
      image: 'www.yashdeliwala.com',
      tech: ['React', 'Bootstrap 5', 'AOS', 'Swiper'],
      liveDemo: '#',
      viewCode: '#'
    },
    {
      title: 'E-commerce Website',
      description: 'A full-stack e-commerce platform with Next.js, featuring cart functionality, checkout, and CMS integration.',
      image: 'https://ecommerece-reduxtoolkit.vercel.app/',
      tech: ['Next.js', 'Tailwind CSS', 'Sanity CMS', 'Stripe'],
      liveDemo: '#',
      viewCode: '#'
    }
  ];

  return (
    <section id="projects" className="section-padding" style={{ backgroundColor: 'var(--card-bg)' }}>
      <Container>
        <div data-aos="fade-up" className="text-center mb-5">
          <h2 className="section-title">My Projects</h2>
          <p className="text-secondary mt-4 max-w-2xl mx-auto" style={{ maxWidth: '600px' }}>
            A showcase of my recent work. These projects demonstrate my ability to translate complex requirements into functional, scalable, and visually appealing applications.
          </p>
        </div>

        <Row className="g-4">
          {projects.map((project, index) => (
            <Col lg={4} md={6} key={index} data-aos="fade-up" data-aos-delay={index * 150}>
              <Card 
                className="h-100 border-0 shadow-sm hover-up overflow-hidden"
                style={{ backgroundColor: 'var(--bg-color)', borderRadius: '12px' }}
              >
                <div className="position-relative overflow-hidden" style={{ height: '200px' }}>
                  <Card.Img 
                    variant="top" 
                    src={project.image} 
                    className="h-100 w-100 object-fit-cover transition-all duration-500 hover-scale"
                    style={{ transition: 'transform 0.5s ease' }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                </div>
                <Card.Body className="d-flex flex-column p-4">
                  <Card.Title className="fw-bold fs-5 mb-3 text-white">{project.title}</Card.Title>
                  <Card.Text className="text-secondary mb-4 flex-grow-1">
                    {project.description}
                  </Card.Text>
                  
                  <div className="mb-4 d-flex gap-2 flex-wrap">
                    {project.tech.map((tech, techIndex) => (
                      <span 
                        key={techIndex} 
                        className="badge text-primary"
                        style={{ backgroundColor: 'var(--primary-color)15', border: '1px solid var(--primary-color)30' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="d-flex gap-2 mt-auto">
                    <a href={project.liveDemo} className="btn btn-primary-custom flex-grow-1 d-flex justify-content-center align-items-center gap-2">
                      <i className="ri-external-link-line"></i> Live Demo
                    </a>
                    <a href={project.viewCode} className="btn btn-outline-custom flex-grow-1 d-flex justify-content-center align-items-center gap-2">
                      <i className="ri-github-fill"></i> Code
                    </a>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;
