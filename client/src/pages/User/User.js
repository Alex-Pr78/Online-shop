        <p>Загрузка...</p>
      ) : id && device ? (
        <Card style={{ marginTop: "20px", padding: "20px" }}>
          <h4>Написать отзыв на товар</h4>
          <Row className="align-items-center">
            <Col md={3}>
              <Image
                width={200}
                height={150}
                src={device.img ? `${API_URL}/static/${device.img}` : "/logo192.png"}
              />
            </Col>
