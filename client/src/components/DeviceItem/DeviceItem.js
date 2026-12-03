import { Col, Image, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useContext } from "react";
import star from "../../icons/star.svg";
import commentIcon from "../../icons/comment.svg";
import { DEVICE_ROUTE, API_URL } from "../../utils";
import { useBasket } from "../../hooks/useBasket";
import { Context } from "../../index";
import { observer } from "mobx-react-lite";
import styled from "styled-components";

const Card = styled.div`
  display: flex;
  flex-direction: column;
  width: 270px;
  height: 345px;
  padding: 10px;
  margin: 10px;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.15);
  transition: 0.3s;

  &: hover {
    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.35);
  }

  @media (max-width: 1400px) {
    width: 350px;
  }
`;

export const DeviceItem = observer(({ device }) => {
  const deviceId = device._id || device.id;
  const { handleAddToBasket } = useBasket();
  const { feedback } = useContext(Context);

  const commentCount = feedback.getFeedbackCount(deviceId);
  const hasDiscount =
    device.originalPrice && device.price < device.originalPrice;

  return (
    <Link to={`${DEVICE_ROUTE}/${deviceId}`} style={{ textDecoration: "none" }}>
      <Col md={3} className={"mt-3"}>
        <Card>
          <Image
            style={{ margin: "0 auto", paddingTop: 10 }}
            width={200}
            height={130}
            src={`${API_URL}/${device.img}`}
          />
          <div
            style={{
              border: "1px solid #9a9696",
              width: "100%",
              marginTop: "1.5rem",
            }}
          ></div>
          <div className="text-black-50 mt-2 d-flex justify-content-between align-items-center">
            <div
              style={{ color: "#207695", fontWeight: "bold", fontSize: "20px" }}
            >
              {device.brand?.name}
            </div>
            <div className="d-flex mt-2 align-items-center">
              <div>{device.rating}</div>
              <Image width={20} src={star} />
            </div>
          </div>
          <div
            style={{
              color: "#4a4949",
              fontWeight: "bold",
              fontSize: "20px",
              background: hasDiscount ? "aqua" : "transparent",
              padding: hasDiscount ? "0px 4px" : "0",
              borderRadius: hasDiscount ? "4px" : "0",
            }}
          >
            {device.price} руб
          </div>
          <div>{device.name}</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: "5px",
              gap: "5px",
            }}
          >
            <Image width={18} src={commentIcon} />
            <span style={{ fontSize: "14px", color: "#666" }}>
              {commentCount}
            </span>
          </div>
          <Button
            onClick={(e) => {
              e.preventDefault();
              handleAddToBasket(deviceId);
            }}
            style={{ marginTop: "10px", width: "100%" }}
          >
            В корзину
          </Button>
        </Card>
      </Col>
    </Link>
  );
});
