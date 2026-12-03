import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Table, Button } from "react-bootstrap";
import { getStatistics, deleteAllStatistics } from "../../http/deviceAPI";

export const Statistics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadStatistics = () => {
    getStatistics()
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Ошибка загрузки статистики:", error);
        setLoading(false);
      });
  };

    useEffect(() => {
    loadStatistics();
  }, []);

  const handleClearStatistics = async () => {
    if (window.confirm("Вы уверены, что хотите очистить всю статистику продаж?")) {
      try {
        await deleteAllStatistics();
        setStats({
          usersCount: stats.usersCount,
          stockByType: stats.stockByType,
          totalSales: 0,
          ordersCount: 0,
          recentOrders: [],
        });
      } catch (error) {
        alert("Ошибка при очистке статистики");
      }
    }
  };

  if (loading) {
    return <Container className="mt-4"><p>Загрузка статистики...</p></Container>;
  }

  if (!stats) {
    return <Container className="mt-4"><p>Нет данных</p></Container>;
  }

  return (
    <Container className="mt-4">
      <h2>Статистика</h2>

      <div className="mt-3 mb-3">
        <Button variant="danger" onClick={handleClearStatistics}>
          Очистить статистику продаж
        </Button>
      </div>

      <Row className="mt-4">
        <Col md={4}>
          <Card>
            <Card.Body style={{ boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)" }}>
              <Card.Title>Зарегистрировано пользователей</Card.Title>
              <Card.Text style={{ fontSize: 32, fontWeight: "bold" }}>
                {stats.usersCount}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Body style={{ boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)" }}>
              <Card.Title>Оформлено заказов</Card.Title>
              <Card.Text style={{ fontSize: 32, fontWeight: "bold" }}>
                {stats.ordersCount}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Body style={{ boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)" }}>
              <Card.Title>Общая сумма продаж</Card.Title>
              <Card.Text style={{ fontSize: 32, fontWeight: "bold" }}>
                {stats.totalSales} руб.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col md={6}>
          <Card style={{ boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)" }}>
            <Card.Header>Товары на складе по типам</Card.Header>
            <Card.Body>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Тип товара</th>
                    <th>Количество на складе</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.stockByType.map((item) => (
                    <tr key={item._id}>
                      <td>{item._id}</td>
                      <td>{item.totalQuantity} шт.</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Последние заказы */}
      <Row className="mt-4">
        <Col md={12}>
          <Card style={{ boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)" }}>
            <Card.Header>Последние заказы</Card.Header>
            <Card.Body>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>ID заказа</th>
                    <th>Кол-во товаров</th>
                    <th>Сумма</th>
                    <th>Дата</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.itemsCount}</td>
                      <td>{order.total} руб.</td>
                      <td>
                        {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};