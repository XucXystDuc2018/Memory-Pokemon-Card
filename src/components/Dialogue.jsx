import { Modal, Button } from "react-bootstrap";

const Dialogue = ({ show, handleClose, score }) => {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Game Over</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div>Woohoo! Did you win or lose?</div>
        <span>Score: {score}</span>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={handleClose}>
          Okay
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default Dialogue;
