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
            src={device.img ? `${API_URL}/${device.img}` : "/logo192.png"}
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
        <Col md={4}>
          <Row className="d-flex flex-column align-items-center">
            <h2 style={{ textAlign: "center", marginTop: "20px" }}>
              {device.brand?.name}
            </h2>
            <div
              className="d-flex align-items-center justify-content-center"
              style={{
                background: `url(${bigStar}) no-repeat center center`,
                width: 240,
                height: 240,
                backgroundSize: "cover",
                fontSize: 43,
              }}
            >
              {device.rating}
            </div>
          </Row>
        </Col>
        <Col
          md={4}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "end",
            gap: "10px",
            padding: "30px",
          }}
        >
          <Card
            className="d-flex flex-column align-items-center justify-content-center"
            style={{
              width: 250,
              height: 200,
              fontSize: 32,
              boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)",
            }}
          >
            {discount > 0 && (
              <Badge
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-11px",
                  backgroundColor: "#28a745",
                  fontSize: "18px",
                  padding: "8px 12px",
                }}
              >
                -{discount}%
              </Badge>
            )}
            {device.originalPrice && device.price < device.originalPrice && (
              <small
                style={{
                  textDecoration: "line-through",
                  color: "#999",
                  marginBottom: "5px",
                }}
              >
                {device.originalPrice} руб.
              </small>
            )}

            <h3 style={{ color: discount > 0 ? "red" : "inherit" }}>
              {device.price} руб.
            </h3>
            <small
              style={{
                fontSize: "18px",
                color: device.quantity > 0 ? "#888" : "red",
              }}
            >
              {device.quantity > 0
                ? `На складе: ${device.quantity} шт.`
                : "Нет в наличии"}
            </small>
            <Button
              style={{ marginTop: "20px" }}
              onClick={() => handleAddToBasket(id)}
            >
              Добавить в корзину
            </Button>
          </Card>
          <ProductRating deviceId={id} />
        </Col>
      </Row>
      <Row className="d-flex flex-column m-3" style={{ width: 400 }}>
        <h4>Характеристики</h4>

        {infoList.map((info, index) => (
          <Row
            key={info._id || index}
            style={{
              background: index % 2 === 0 ? "#cccccc6d" : "transparent",
            }}
          >
            {info.title}: {info.description}
          </Row>
        ))}
      </Row>

      <Row className="mt-4" style={{ padding: "20px" }}>
        <h4>Отзывы покупателей</h4>
        <Button
          onClick={handleWriteFeedback}
          style={{ margin: "20px", width: "200px", height: "40px" }}
        >
          Написать отзыв
        </Button>

        {feedback.loading ? (
          <p>Загрузка отзывов...</p>
        ) : feedback.feedbacks.length > 0 ? (
          <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            {feedback.feedbacks.map((feedbackItem) => (
              <Card
                key={feedbackItem._id}
                style={{
                  marginBottom: "15px",
                  boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)",
                }}
              >
                <Card.Body>
                  <Card.Title
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>{feedbackItem.user?.login}</span>
                    {user.isAuth &&
                      feedbackItem.user?._id === user.user._id && (
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteFeedback(feedbackItem._id)}
                        >
                          Удалить
                        </Button>
                      )}
                  </Card.Title>
                  <Card.Text style={{ marginTop: "10px" }}>
                    {feedbackItem.content}
                  </Card.Text>
                  <small style={{ color: "#888" }}>
                    {new Date(feedbackItem.createdAt).toLocaleDateString()}
                  </small>
                </Card.Body>
              </Card>
            ))}
          </div>
        ) : (
          <p>Отзывов пока нет. Будьте первым!</p>
        )}
      </Row>
    </Container>
  );
});
