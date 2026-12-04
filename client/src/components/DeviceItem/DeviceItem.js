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
            src={device.img ? `${API_URL}/static/${device.img}` : "/logo192.png"}
          />
          <div
            style={{
              border: "1px solid #9a9696",
              width: "100%",
              marginTop: "1.5rem",
            }}
          ></div>
          <div className="text-black-50 mt-2 d-flex justify-content-between align-items-center">
            <div>
              {hasDiscount && (
                <Badge bg="danger" className="mr-2">
                  -{Math.round(((device.originalPrice - device.price) / device.originalPrice) * 100)}%
                </Badge>
              )}
              <span style={{ fontSize: "18px" }}>{device.price} руб.</span>
            </div>
            <div className="d-flex align-items-center">
              <Image src={star} width={16} height={16} className="mr-1" />
              <span>{device.rating}</span>
              <Image src={commentIcon} width={16} height={16} className="ml-2 mr-1" />
              <span>{commentCount}</span>
            </div>
          </div>
          <div className="mt-2">
            <h6>{device.name}</h6>
          </div>
          <div className="mt-auto">
            <Button
              variant="outline-primary"
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleAddToBasket(device);
              }}
            >
              В корзину
            </Button>
          </div>
        </Card>
      </Col>
    </Link>
  );
});
