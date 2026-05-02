import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";

function Projects() {
  const projects = [
    { title: "Hotel Management System", id: 1 },
    { title: "Hospital Management System", id: 2 },
    { title: "Inventory Management System", id: 3 },
    { title: "Cafe Billing System", id: 4 },
    { title: "Car Parking System", id: 5 },
    { title: "Bus Tracking System", id: 6 },
    { title: "College Website", id: 7 },
  ];

  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
          {projects.map((project) => (
            <Col md={4} key={project.id} className="project-card" style={{ marginBottom: "30px" }}>
              <div
                style={{
                  padding: "20px",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  borderRadius: "10px",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: "150px",
                }}
              >
                <h4 style={{ color: "white", textAlign: "center", margin: 0 }}>
                  {project.title}
                </h4>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
