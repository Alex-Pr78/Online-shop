import { useContext, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../../index";
import {
  getBasket,
  removeFromBasket,
  clearBasket,
  checkout,
} from "../../http/deviceAPI";
import { Container, Button, Table } from "react-bootstrap";
import { API_URL } from "../../utils";

export const Basket = observer(() => {
  const { basket, user } = useContext(Context);

  
  useEffect(() => {
    if (user.isAuth) {
      getBasket().then((data) => {
        basket.setItems(data.devices);
        basket.setTotalCount(data.devices.length);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRemove = async (basketDeviceId) => {
    try {
      await removeFromBasket(basketDeviceId);
      basket.setItems(
        basket.items.filter((item) => item.basketDeviceId !== basketDeviceId),
      );
      basket.setTotalCount(basket.totalCount - 1);
    } catch (error) {
      alert("Ошибка при удалении");
    }
  };

  const handleClear = async () => {
    try {
      await clearBasket();
      basket.clear();
      basket.setTotalCount(0);
    } catch (error) {
      alert("Ошибка при очистке корзины");
    }
  };

  const totalPrice = basket.items.reduce((sum, item) => sum + item.price, 0);

  if (!user.isAuth) {
    return (
      <Container className="mt-4">
        <h2>Корзина</h2>
        <p>Для просмотра корзины необходимо авторизоваться</p>
      </Container>
    );
  }

  const handleCheckout = async () => {
    try {
      await checkout();
      basket.clear();
      basket.setTotalCount(0);
      alert("Заказ успешно оформлен!");
    } catch (error) {
      alert(error.response?.data?.message || "Ошибка при оформлении заказа");
    }
  };

  return (
    <Container className="mt-4">
      <h2>Корзина</h2>

      {basket.items.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Изображение</th>
                <th>Название</th>
                <th>Цена</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {basket.items.map((item, index) => (
                <tr key={item._id || index}>
                  <td>
                    <img
                      src={`${API_URL}/${item.img}`}
                      alt={item.name}
                      style={{ width: 50, height: 50, objectFit: "cover" }}
                    />
                  </td>
                  <td>{item.name}</td>
                  <td>{item.price} руб</td>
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

          <div style={{ marginTop: "20px", textAlign: "right" }}>
            <h4>Итого: {totalPrice} руб</h4>
            <Button
              variant="danger"
              onClick={handleClear}
              style={{ marginRight: "10px" }}
            >
              Очистить корзину
            </Button>
            <Button variant="success" size="lg" onClick={handleCheckout}>
              Оформить заказ
            </Button>
          </div>
        </>
      )}
    </Container>
  );
});
