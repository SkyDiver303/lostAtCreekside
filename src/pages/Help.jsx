import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Button } from "react-bootstrap";

const navigate = useNavigate();
const judge = () => {
    navigate("/judge")
}

function Help() {
    return(
        <>
        <div>Help</div>
        <div>Help</div>
        </>
    );
}

export default Help;