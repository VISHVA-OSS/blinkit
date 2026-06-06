import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./BannerSection.css";

export default function BannerSection() {
  return (
    <Container fluid className="py-3">
      <Row className="g-3 justify-content-center">

        <Col xs={12} md={6} lg={4}>
          <div className="banner-card1">
            <img src="/images/pharmacy.avif" className="banner-img-full" />
          </div>
        </Col>

        <Col xs={12} md={6} lg={4}>
          <div className="banner-card2">
            <img src="/images/pet.avif" className="banner-img-full" />
          </div>
        </Col>

        <Col xs={12} md={6} lg={4}>
          <div className="banner-card3">
            <img src="/images/baby.avif" className="banner-img-full" />
          </div>
        </Col>

      </Row>
    </Container>
  );
}