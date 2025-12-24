import { Card, Button } from "react-bootstrap";

const CardItem = ({ pokemonData, isLoading, handleCardClick }) => {
  return (
      <Card onClick={() => handleCardClick(pokemonData.id)} className="glow-on-hover" style={{ cursor: "pointer" }}>
      {isLoading ? (
        <div className="spinner-border" role="status">
          <span className="sr-only"></span>
        </div>
      ) : (
        <>
          <Card.Img
            variant="top"
            src={pokemonData.imgUrl}
            height="300px"
            width="200px"
            style={{ objectFit: "cover" }}
          />

          <Card.Body style={{backgroundColor: "#4d8f2e", color: "#FDFDFD"}}>
            <Card.Title>{pokemonData.name}</Card.Title>
          </Card.Body>
        </>
      )}
    </Card>
  );
};

export default CardItem;
