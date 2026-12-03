import { useContext, useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../../index";
import { Container, Card, Row, Col, Image, Button } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { fetchOneDevices } from "../../http/deviceAPI";
import { API_URL } from "../../utils";
import { FeedbackForm } from "../../components";

export const User = observer(() => {
  const { user, feedback } = useContext(Context);
  const { id } = useParams();
  const navigate = useNavigate();
  const [device, setDevice] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const currentPath = window.location.pathname;

    if (currentPath.includes("/device/") && currentPath.includes("/user")) {
      
      fetchOneDevices(id)
        .then((data) => setDevice(data))
        .catch((e) => {
          console.error("Device error:", e);
          setDevice(null);
        })
        .finally(() => setLoading(false));
    } else {
      
      setLoading(false);
    }
  }, [id, navigate]);

  if (!user.isAuth) {
    return (
      <Container className="mt-4">
        <h2>Личный кабинет</h2>
        <p>Для просмотра личного кабинета необходимо авторизоваться</p>
        <Button onClick={() => navigate("/login")}>Войти</Button>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card style={{ padding: "20px" }}>
        <h2>Личный кабинет</h2>
        <Card.Body>
          <Card.Text>
            <strong>Логин:</strong> {user.user.login || "Неизвестно"}
          </Card.Text>
          <Card.Text>
            <strong>Email:</strong> {user.user.email || "Неизвестно"}
          </Card.Text>
        </Card.Body>
      </Card>

      {loading ? (
        <p>Загрузка...</p>
      ) : id && device ? (
        <Card style={{ marginTop: "20px", padding: "20px" }}>
          <h4>Написать отзыв на товар</h4>
          <Row className="align-items-center">
            <Col md={3}>
              <Image
                width={200}
                height={150}
                src={`${API_URL}/${device.img}`}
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
          <FeedbackForm
            deviceId={id}
            onFeedbackAdded={() => {
              feedback.getFeedbacks(id);
              navigate(`/device/${id}`);
            }}
          />
        </Card>
      ) : (
        <Card style={{ marginTop: "20px", padding: "20px" }}>
          <h4>Ваши отзывы</h4>
          <p>Выберите товар из каталога, чтобы оставить отзыв</p>
          <Button onClick={() => navigate("/")}>Перейти в каталог</Button>
        </Card>
      )}
    </Container>
  );
});
