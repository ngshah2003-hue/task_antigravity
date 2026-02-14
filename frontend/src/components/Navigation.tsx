import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth';

const Navigation: React.FC = () => {
    const { getAuth, saveAuth, saveCurrentUser } = useAuth();
    const navigate = useNavigate();
    const token = getAuth();

    const handleLogout = () => {
        saveAuth(undefined);
        saveCurrentUser({});
        navigate('/login');
    };

    return (
        <Navbar bg="light" expand="lg" className="shadow-sm mb-4">
            <Container>
                <Navbar.Brand as={Link} to="/dashboard" className="fw-bold text-primary">
                    Scheduling System
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        {token ? (
                            <>
                                <Nav.Link as={Link} to="/dashboard" className="me-3">Dashboard</Nav.Link>
                                <Button variant="outline-danger" size="sm" onClick={handleLogout}>
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                                <Nav.Link as={Link} to="/register">Register</Nav.Link>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;
