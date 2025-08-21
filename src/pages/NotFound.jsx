import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { Button, Container, Row, Col } from "react-bootstrap";

function NotFound() {
  const navigate = useNavigate();

  const signInLink = () => {
    navigate("/sign-in");
  };
  const signUpLink = () => {
    navigate("/sign-up");
  };
  const homepageLink = () => {
    navigate("/");
  };

  return (
    <Container className="d-flex flex-column min-vh-100 justify-content-center align-items-center text-center">
      <Row>
        <Col>
          <h1 className="display-1 fw-bold text-primary">404</h1>
          <h2 className="mb-4">Page Not Found</h2>
          <p className="mb-4 text-muted">
            Oops! It Looks Like The Page You're Looking For Doesn't Exist Or Aas Been Moved.
          </p>
          <div className="d-flex gap-3 justify-content-center">
            <Button variant="primary" onClick={homepageLink}>
              Go to Homepage
            </Button>
            <Button variant="primary" onClick={signInLink}>
              Sign In
            </Button>
            <Button variant="primary" onClick={signUpLink}>
              Sign Up
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default NotFound;