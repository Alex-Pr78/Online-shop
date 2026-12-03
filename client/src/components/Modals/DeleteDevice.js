import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { deleteDevice } from "../../http/deviceAPI";
import { observer } from "mobx-react-lite";
import { useContext } from "react";
import { Context } from "../../index";

export const DeleteDevice = observer(({ show, onHide }) => {
  const { device } = useContext(Context);
  const [deviceId, setDeviceId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleDelete = () => {
    setError(null);
    
    if (!deviceId.trim()) {
      setError("Введите ID устройства");
      return;
    }

    setLoading(true);

    deleteDevice(deviceId)
      .then(() => {
        device.setDevices(
          device.devices.filter(d => d.id !== deviceId)
        );
        alert("Товар удален");
        onHide();
        setDeviceId("");
      })
      .catch(err => {
        setError(err.response?.data?.message || "Ошибка при удалении устройства");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Удалить товар из базы</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && (
          <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
        )}
        <Form>
          <Form.Control
            value={deviceId}
            onChange={(e) => setDeviceId(e.target.value)}
            placeholder={"Введите ID товара"}
          />
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={onHide} disabled={loading}>Закрыть</Button>
        <Button onClick={handleDelete} disabled={loading}>
          {loading ? "Удаление..." : "Удалить"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
});