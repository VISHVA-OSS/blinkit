import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import CategoryCard from "./CategoryCard";
import categories from "./categoryData";

export default function CategoryGrid() {
  const handleClick = (category) => {
    console.log("Clicked:", category.name);
  };

  return (
    <Container fluid className="px-3 px-md-4">
      <Row className="g-3" className="category-row" >
  {categories.map((cat) => (
    <Col
      key={cat.id}
      className="d-flex justify-content-center"
    >
      <CategoryCard
        name={cat.name}
        image={cat.image}
        onClick={() => handleClick(cat)}
      />
    </Col>
  ))}
</Row>
    </Container>
  );
}