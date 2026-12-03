import { useState, useEffect, useContext } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../../../index";
import { getDeviceRating, setDeviceRating } from "../../../http/deviceAPI";
import { Card, Form, Button, ProgressBar } from "react-bootstrap";
import star from "../../../icons/star.svg";

export const ProductRating = observer(({ deviceId }) => {
  const { user } = useContext(Context);
  const [rating, setRating] = useState({ rate: 0, count: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } });
  const [selectedRate, setSelectedRate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (deviceId) {
      getDeviceRating(deviceId).then(data => {
        setRating(data);
      });
    }
  }, [deviceId]);

  const handleVote = async () => {
    if (!user.isAuth) {
      setError("Необходимо авторизоваться");
      return;
    }
    if (!selectedRate) {
      setError("Выберите рейтинг");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await setDeviceRating(deviceId, selectedRate);
      const updated = await getDeviceRating(deviceId);
      setRating(updated);
      setSelectedRate(null);
    } catch (err) {
      setError(err.response?.data?.message || "Ошибка при отправке рейтинга");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card style={{ width: 250, padding: "15px", boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)", }}>
      <Card.Body>
        <Card.Title style={{ fontSize: "16px", marginBottom: "10px" }}>Рейтинг товара</Card.Title>
        
        <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
          <span style={{ fontSize: "24px", fontWeight: "bold", marginRight: "10px" }}>
            {rating.rate || 0}
          </span>
          <img src={star} alt="star" width={24} />
          <span style={{ fontSize: "12px", color: "#888", marginLeft: "5px" }}>
            ({rating.count} отзывов)
          </span>
        </div>

        {[5, 4, 3, 2, 1].map((num) => {
          const count = rating.distribution[num] || 0;
          const percent = rating.count > 0 ? Math.round((count / rating.count) * 100) : 0;

          return (
            <div key={num} style={{ marginBottom: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
                <Form.Check
                  type="radio"
                  name="rating"
                  checked={selectedRate === num}
                  onChange={() => setSelectedRate(num)}
                  style={{ marginRight: "8px" }}
                />
                <span style={{ width: "20px", textAlign: "center" }}>{num}</span>
                <span style={{ width: "20px", textAlign: "center", color: "#888" }}>★</span>
                <div style={{ flex: 1, margin: "0 10px" }}>
                  <ProgressBar
                    now={percent}
                    variant={num >= 4 ? "success" : num >= 3 ? "warning" : "danger"}
                    style={{ height: "6px" }}
                  />
                </div>
                <span style={{ fontSize: "11px", width: "35px", textAlign: "right" }}>{percent}%</span>
              </div>
            </div>
          );
        })}

        {error && <div style={{ color: "red", fontSize: "12px", marginTop: "8px" }}>{error}</div>}

        {user.isAuth && (
          <Button
            onClick={handleVote}
            disabled={loading || !selectedRate}
            size="sm"
            style={{ width: "100%", marginTop: "12px" }}
          >
            {loading ? "Отправка..." : "Поставить рейтинг"}
          </Button>
        )}
      </Card.Body>
    </Card>
  );
});