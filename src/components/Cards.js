import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import ReactStars from 'react-stars'
import { Link } from 'react-router-dom';
function Cards({ el }) {
  return (
    <Link to={`/trailer/${el.name}`} style={{textDecoration:"none",}}>
    <div className="card-item">
      <Card className="movie-card">
        <Card.Img variant="top" src={el.posterurl} className="movie-poster" />
        <Card.Body className="card-body">
          <Card.Title className="movie-title">{el.name}</Card.Title>
          <Card.Text className="card-text">
            {el.description}
          </Card.Text>
          <Button variant="primary" className="btn-primary">
            View Details
          </Button>
          <ReactStars
            count={5}
            value={el.rating}
            size={28}
            color2={'#ffd700'}
            edit={false}
          />
        </Card.Body>
      </Card>
    </div></Link>
  );
}

export default Cards;
