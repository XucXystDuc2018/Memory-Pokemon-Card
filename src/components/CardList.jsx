import { useEffect, useState } from "react";
import { Row, Col } from "react-bootstrap";
import CardItem from "./CardItem";

const CardList = ({ pokemonsData, isLoading, handleCardItemsClick }) => {
  return (
    <>
      <Row md={3} xs={2} lg={4} className="g-3 mt-2">
        {pokemonsData.map((pokemon) => (
          <Col key={pokemon.id}>
            <CardItem
              pokemonData={pokemon}
              isLoading={isLoading}
              handleCardClick={handleCardItemsClick}
            />
          </Col>
        ))}
      </Row>
    </>
  );
};

export default CardList;
