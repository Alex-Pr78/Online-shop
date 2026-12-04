import { useContext, useEffect } from "react";
import { Table, Button } from "react-bootstrap";
import { observer } from "mobx-react-lite";
import { Context } from "../../index";
import { deleteFromBasket, getBasket } from "../../http/basketAPI";
import { API_URL } from "../../utils";

export const Basket = observer(() => {
  const { basket } = useContext(Context);

  useEffect(() => {
    getBasket().then((data) => basket.setBasket(data));
  }, []);

  const handleRemove = async (basketDeviceId) => {
    try {
      await deleteFromBasket(basketDeviceId);
      getBasket().then((data) => basket.setBasket(data));
    } catch (e) {
      alert("Ошибка при удалении из корзины");
    }
  };

  const handleAdd = async (basketDeviceId, quantity) => {
    try {
      getBasket().then((data) => basket.setBasket(data));
    } catch (e) {
      alert("Ошибка при обновлении количества");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Корзина</h2>
      {basket.items.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Фото</th>
                <th>Название</th>
                <th>Цена</th>
                <th>Количество</th>
                <th>Сумма</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {basket.items.map((item, index) => (
                <tr key={item._id || index}>
                  <td>
                    <img
                      src={item.img ? `${API_URL}/static/${item.img}` : "/logo192.png"}
                      alt={item.name}
                      style={{ width: 50, height: 50, objectFit: "cover" }}
                    />
                  </td>
                  <td>{item.name}</td>
                  <td>{item.price} руб</td>
                  <td>
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() => handleRemove(item.basketDeviceId)}
                    >
                      -
                    </Button>
                    {" "}{item.quantity}{" "}
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() => handleAdd(item.basketDeviceId, item.quantity + 1)}
                    >
                      +
                    </Button>
                  </td>
                  <td>{item.price * item.quantity} руб</td>
                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleRemove(item.basketDeviceId)}
                    >
                      Удалить
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          <h4>Итого: {basket.total} руб</h4>
        </>
      )}
    </div>
  );
});
