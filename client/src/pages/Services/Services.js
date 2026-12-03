import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { FaTools, FaTruck, FaLaptop, FaShieldAlt, FaCreditCard } from "react-icons/fa";

const SERVICE_CARDS = [
  {
    id: 1,
    title: "Сборка компьютера",
    description: "Индивидуальная сборка ПК под ваши задачи",
    icon: <FaTools size={40} />,
    link: "/services/assembly",
  },
  {
    id: 2,
    title: "Доставка",
    description: "Быстрая доставка по всей России",
    icon: <FaTruck size={40} />,
    link: "/services/delivery",
  },
  {
    id: 3,
    title: "Цифровые услуги",
    description: "Лицензии ПО и цифровые товары",
    icon: <FaLaptop size={40} />,
    link: "/services/digital",
  },
  {
    id: 4,
    title: "Установка техники",
    description: "Настройка и установка purchased техники",
    icon: <FaTools size={40} />,
    link: "/services/installation",
  },
  {
    id: 5,
    title: "Защита покупки",
    description: "Расширенная гарантия и защита",
    icon: <FaShieldAlt size={40} />,
    link: "/services/protection",
  },
  {
    id: 6,
    title: "Помощь покупателю",
    description: "Рассрочка и кредит",
    icon: <FaCreditCard size={40} />,
    link: "/services/protection",
  },
];

const ServiceCard = styled(Card)`
  text-align: center;
  padding: 30px 20px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  .card-icon {
    color: #0d6efd;
    margin-bottom: 15px;
  }

  .card-title {
    font-weight: 600;
    margin-bottom: 10px;
  }

  .card-description {
    color: #6c757d;
    font-size: 0.95rem;
  }
`;

export const Services = () => {
  return (
    <Container className="mt-4">
      <h2 className="mb-4 text-center">Сервисы и услуги</h2>
      <Row>
        {SERVICE_CARDS.map((service) => (
          <Col style={{marginBottom: "20px"}} md={4} key={service.id}>
            <Link to={service.link} style={{ textDecoration: "none" }}>
              <ServiceCard>
                <Card.Body className="d-flex flex-column align-items-center">
                  <div className="card-icon">{service.icon}</div>
                  <Card.Title>{service.title}</Card.Title>
                  <Card.Text className="card-description">
                    {service.description}
                  </Card.Text>
                </Card.Body>
              </ServiceCard>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
};