
import React, { useState } from "react";
import { Card, Button } from "react-bootstrap";
import { FaHeart, FaCartPlus } from "react-icons/fa";

const CardMedSearch = ({ product }) => {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isInCart, setIsInCart] = useState(false);

  const toggleFavourite = () => {
    setIsFavorited(!isFavorited);
  };

  const toggleCart = () => {
    setIsInCart(!isInCart);
  };

  return (
    <Card className="shadow-sm border-0 rounded-4" style={{ width: "18rem" }}>
      <div className="position-relative">
        <Card.Img
          variant="top"
          src={product.imageUrl}
          alt={product.name}
          className="rounded-top-4"
          style={{ height: "200px", objectFit: "cover" }}
        />
        <div className="position-absolute top-0 end-0 m-2 d-flex gap-2">
          <Button
            variant="light"
            size="sm"
            className="rounded-circle shadow-sm"
            onClick={toggleFavourite}
          >
            <FaHeart color={isFavorited ? "red" : "gray"} />
          </Button>
          <Button
            variant="light"
            size="sm"
            className="rounded-circle shadow-sm"
            onClick={toggleCart}
          >
            <FaCartPlus color={isInCart ? "green" : "gray"} />
          </Button>
        </div>
      </div>

      <Card.Body className="text-center">
        {product.brand && (
          <Card.Subtitle className="text-muted mb-1">
            {product.brand}
          </Card.Subtitle>
        )}
        <Card.Title className="fw-bold">{product.name}</Card.Title>

        {product.price && (
          <p className="text-danger fw-bold mb-2">${product.price}</p>
        )}

        <Button variant="dark" className="rounded-3 px-3">
          شراء الآن
        </Button>
      </Card.Body>
    </Card>
  );
};

export default CardMedSearch;
