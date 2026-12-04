import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Row, Col, Button, Form } from "react-bootstrap";
import { Context } from "../../index";
import { observer } from "mobx-react-lite";
import { getOneDevice } from "../../http/deviceAPI";
import { API_URL } from "../../utils";

export const User = observer(() => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, feedback } = useContext(Context);
  const [device, setDevice] = useState(null);
  const [content, setContent] = useState("");

  useEffect(() => {
    getOneDevice(id).then((data) => setDevice(data));
  }, [id]);

  const handleSubmit = async () => {
    try {
      await feedback.addFeedback({ content, deviceId: id });
      setContent("");
      alert("Отзыв добавлен");
      navigate(`/device/${id}`);
    } catch (e) {
      alert("Ошибка при добавлении отзыва");
    }
  };

  return (
    <Container className="mt-4">
      <h2>Написать отзыв</h2>
      {device ? (
        <Card style={{ marginTop: "20px", padding: "20px" }}>
          <h4>Написать отзыв на товар</h4>
          <Row className="align-items-center">
            <Col md={3}>
              <img
                src={device.img ? `${API_URL}/static/${device.img}` : "/logo192.png"}
                alt={device.name}
                style={{ width: 200, height: 150, objectFit: "cover" }}
              />
            </Col>
            <Col md={6}>
              <h5>{device.name}</h5>
              <p>Бренд: {device.brand?.name}</p>
              <p>Цена: {device.price} руб.</p>
            </Col>
            <Col md={3}>
              <Button onClick={() => navigate(`/device/${id}`)}>
                ← Вернуться к товару
              </Button>
            </Col>
          </Row>
          <Form.Group className="mt-3">
            <Form.Label>Ваш отзыв</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </Form.Group>
          <Button className="mt-3" onClick={handleSubmit}>
            Отправить
          </Button>
        </Card>
      ) : (
        <p>Загрузка...</p>
      )}
    </Container>
  );
});
