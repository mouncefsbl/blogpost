import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import "../styles/Navbar.css"
import { Link } from 'react-router-dom';
const MyNavbar = () => {
    return (
        <Navbar expand="lg" className="navbar bg-primary" sticky='top'>
            <Container className='kcontainer'>
                <Navbar.Brand href="/">
                    <h1>Blog Post Simple</h1>
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />

                <Navbar.Collapse id="basic-navbar-nav">
                    <div className="navbar-links">
                        <Nav className="me-auto  d-flex align-items-center">
                            <Nav.Link as={Link} to="/" className='link'>Accueil</Nav.Link>
                            <Nav.Link as={Link} to="/articles"className='link'>Toutes les articles</Nav.Link>
                            <Nav.Link as={Link} to="/publierArticle"className='link'>Publier un article</Nav.Link>
                        </Nav>
                    </div>
                </Navbar.Collapse>
            </Container>
        </Navbar>

    )
}

export default MyNavbar