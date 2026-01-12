import React, { useEffect, useState } from 'react';
import { Card, Container, Row, Col, Spinner } from 'react-bootstrap';

const Paises = () => {
  const [paises, setPaises] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,flags,capital,currencies,languages,population')
      .then(res => res.json())
      .then(data => {
        setPaises(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <Container className="mt-4">
      <Row>
        {paises.map((pais, index) => (
          <Col key={index} sm={12} md={6} lg={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src={pais.flags.png} alt={`Bandera de ${pais.name.common}`} />
              <Card.Body>
                <Card.Title>{pais.name.common}</Card.Title>
                <Card.Text>
                  <strong>Capital:</strong> {pais.capital ? pais.capital[0] : 'N/A'} <br />
                  <strong>Población:</strong> {pais.population.toLocaleString()} <br />
                  <strong>Moneda:</strong> {pais.currencies ? Object.keys(pais.currencies).join(', ') : 'N/A'} <br />
                  <strong>Idioma(s):</strong> {pais.languages ? Object.values(pais.languages).join(', ') : 'N/A'}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Paises;
