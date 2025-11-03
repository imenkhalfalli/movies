import React from 'react'
import ReactStars from 'react-stars'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Container, Nav, Form, FormControl, Button } from 'react-bootstrap';
import AddMovie from './AddMovie';
function Navbarr( {movies,setmovies,settext,setrate}) {
  return (
    <div><>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Navbar</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#features">Movie</Nav.Link>
            <Nav.Link href="#pricing">Contact</Nav.Link>
             <Nav.Link href="#pricing">About</Nav.Link>
          </Nav>
           <ReactStars
  count={5}

  size={24}
  color2={'#ffd700'} 
  onChange={(newRating)=>setrate(newRating)}/>
           <AddMovie movies={movies} setmovies={setmovies}/>
          <Form className="d-flex">
          <FormControl
            type="search"
            placeholder="Search"
            className="me-2"
            aria-label="Search"
            onChange={(e)=>settext(e.target.value)}
          />
          <Button variant="outline-light">Search</Button>
        </Form>
        </Container>
      </Navbar>
    
      
    </></div>
  )
}

export default Navbarr