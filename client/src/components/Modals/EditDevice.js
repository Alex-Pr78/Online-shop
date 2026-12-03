import Modal from "react-bootstrap/Modal";
import { Col, Row } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { fetchOneDevices, updateDevice } from "../../http/deviceAPI";

export const EditDevice = ({ show, onHide }) => {
  const [stockQuantity, setStockQuantity] = useState(null);
  const [deviceId, setDeviceId] = useState("");
  const [device, setDevice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState(0);
  const [pricePercent, setPricePercent] = useState(0);
  const [info, setInfo] = useState([]);
  const [saving, setSaving] = useState(false);

  const searchDevice = async () => {
    if (!deviceId.trim()) return;
    setLoading(true);
    try {
      const data = await fetchOneDevices(deviceId);
      setDevice(data);
      setOriginalPrice(data.price);
      setPrice(data.price);
      setPricePercent(0);
      setStockQuantity(data.quantity || null);
      setInfo(
        (data.info || []).map((item, index) => ({
          ...item,
          number: `${Date.now()}-${index}`,
        }))
      );
    } catch (error) {
      alert("Устройство не найдено");
      setDevice(null);
    } finally {
      setLoading(false);
    }
  };

  const handlePriceChange = (newPrice) => {
    setPrice(newPrice);
    if (originalPrice > 0) {
      const percent = ((newPrice - originalPrice) / originalPrice) * 100;
      setPricePercent(percent);
    }
  };

  const handleSliderChange = (e) => {
    const percent = Number(e.target.value);
    setPricePercent(percent);
    const newPrice = Math.round(originalPrice * (1 + percent / 100));
    handlePriceChange(newPrice);
  };

  const addInfo = () => {
    setInfo([...info, { title: "", description: "", number: `${Date.now()}-${Math.random()}` }]);
  };

  const removeInfo = (number) => {
    setInfo(info.filter((i) => i.number !== number));
  };

  const changeInfo = (key, value, number) => {
    setInfo(
      info.map((i) => (i.number === number ? { ...i, [key]: value } : i)),
    );
  };

  const handleSave = async () => {
    if (!device) return;
    setSaving(true);
    try {
      await updateDevice(device._id, {
        price,
        info: JSON.stringify(info),
        quantity: stockQuantity,
      });
      alert("Устройство обновлено");
      onHide();
    } catch (error) {
      alert("Ошибка при обновлении устройства");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Редактировать устройство</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form.Group className="mb-3">
          <Form.Label>ID устройства</Form.Label>
          <div className="d-flex gap-2">
            <Form.Control
              value={deviceId}
              onChange={(e) => setDeviceId(e.target.value)}
              placeholder="Введите ID устройства"
            />
            <Button onClick={searchDevice} disabled={loading}>
              {loading ? "Поиск..." : "Найти"}
            </Button>
          </div>
        </Form.Group>

        {device && (
          <>
            <Form.Group className="mb-3">
              <Form.Label>Название</Form.Label>
              <Form.Control value={device.name} disabled className="bg-light" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                Цена: {price} руб. ({pricePercent >= 0 ? "+" : ""}
                {pricePercent.toFixed(0)}%)
              </Form.Label>
              <Form.Range
                min={-50}
                max={50}
                step={1}
                value={pricePercent}
                onChange={handleSliderChange}
              />
              <div className="d-flex justify-content-between">
                <small>-50%</small>
                <small>0%</small>
                <small>+50%</small>
              </div>
              <Form.Control
                type="number"
                value={price}
                onChange={(e) => handlePriceChange(Number(e.target.value))}
                className="mt-2"
                placeholder="Или введите цену вручную"
                min="0"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Количество на складе</Form.Label>
              <Form.Control
                type="number"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(Number(e.target.value))}
                min="0"
              />
            </Form.Group>

            <hr />
            <h6>Характеристики</h6>
            <Button onClick={addInfo} className="mb-3">
              Добавить новое свойство
            </Button>
            {info.map((i) => (
              <Row className="mt-2" key={i.number}>
                <Col md={4}>
                  <Form.Control
                    value={i.title}
                    onChange={(e) =>
                      changeInfo("title", e.target.value, i.number)
                    }
                    placeholder="Введите название свойства"
                  />
                </Col>
                <Col md={4}>
                  <Form.Control
                    value={i.description}
                    onChange={(e) =>
                      changeInfo("description", e.target.value, i.number)
                    }
                    placeholder="Введите описание свойства"
                  />
                </Col>
                <Col md={4}>
                  <Button onClick={() => removeInfo(i.number)}>Удалить</Button>
                </Col>
              </Row>
            ))}
          </>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={onHide}>Закрыть</Button>
        <Button onClick={handleSave} disabled={!device || saving}>
          {saving ? "Сохранение..." : "Сохранить"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
