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
