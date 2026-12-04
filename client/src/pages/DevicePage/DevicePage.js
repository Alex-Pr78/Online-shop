import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Col,
  Image,
  Row,
  Button,
  Card,
  Badge,
} from "react-bootstrap";
import bigStar from "../../icons/big_star.svg";
import { fetchOneDevices } from "../../http/deviceAPI";
import { API_URL } from "../../utils";
import { useBasket } from "../../hooks/useBasket";
import { ProductRating } from "./ProductRating/ProductRating";
import { Context } from "../../index";
import { observer } from "mobx-react-lite";

export const DevicePage = observer(() => {
  const [device, setDevice] = useState({ info: [] });
  const { id } = useParams();
  const { handleAddToBasket } = useBasket();
  const { user, feedback } = useContext(Context);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOneDevices(id)
      .then((data) => setDevice(data))
      .catch((e) => console.error("Device error:", e));

    feedback.getFeedbacks(id);
  }, [id, feedback]);

  const infoList = device?.info || [];

  const discount =
    device.originalPrice && device.price < device.originalPrice
      ? Math.round(
          ((device.originalPrice - device.price) / device.originalPrice) * 100,
        )
      : 0;

  const handleWriteFeedback = () => {
    if (!user.isAuth) {
      navigate("/login");
      return;
    }
    navigate(`/device/${id}/user`);
  };

  const handleDeleteFeedback = async (feedbackId) => {
    try {
      await feedback.deleteFeedback(feedbackId);
      feedback.getFeedbacks(id);
    } catch (e) {
      alert("Ошибка при удалении отзыва");
    }
  };

  return (
    <Container
      className="mt-3"
      style={{
        boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)",
        marginBottom: "20px",
        borderRadius: "8px",
      }}
    >
      <Row>
        <Col md={4}>
          <Image
            style={{ margin: "20px" }}
            width={350}
            height={220}
            src={device.img ? `${API_URL}/static/${device.img}` : "/logo192.png"}
            onError={(e) => {
              e.target.src = "/logo192.png";
            }}
          />
          <Row
            style={{
              background: "#cccccc6d",
              margin: " 20px 0px 20px 20px",
              padding: "10px",
            }}
          >
            <strong>Артикул:</strong> {device._id}
          </Row>
        </Col>
        <Col md={8}>
          <h3>{device.name}</h3>
          {discount > 0 && (
            <Badge bg="danger" className="mb-2">
              Скидка {discount}%
            </Badge>
          )}
          <h4>{device.price} руб.</h4>
          {device.originalPrice && device.originalPrice !== device.price && (
            <h6 className="text-muted text-decoration-line-through">
              {device.originalPrice} руб.
            </h6>
          )}
          <p>Бренд: {device.brand?.name}</p>
          <p>Тип: {device.type?.name}</p>
          <p>Количество: {device.quantity}</p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => handleAddToBasket(device)}
          >
            В корзину
          </Button>
          <ProductRating rating={device.rating} feedbacks={device.feedbacks} />
        </Col>
      </Row>
      {infoList.length > 0 && (
        <Row className="mt-4">
          <Col md={8}>
            <Card>
              <Card.Header>Характеристики</Card.Header>
              <Card.Body>
                {infoList.map((info, index) => (
                  <Row key={index} className="mb-2">
                    <Col md={4}>
                      <strong>{info.title}</strong>
                    </Col>
                    <Col md={8}>
                      {info.description} {info.unit && `(${info.unit})`}
                    </Col>
                  </Row>
                ))}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
      {user.isAuth && (
        <Row className="mt-4">
          <Col md={8}>
            <Button onClick={handleWriteFeedback}>Написать отзыв</Button>
          </Col>
        </Row>
      )}
    </Container>
  );
});
