import { Spinner } from "react-bootstrap";
import styled from "styled-components";

const Overlay = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: rgba(255, 255, 255, 0.9);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
`;

const LoadingText = styled.p`
  margin-top: 16px;
  font-size: 1.1rem;
  color: #6c757d;
  font-weight: 500;
`;

export const LoadingSpinner = () => {
  return (
    <Overlay>
      <Spinner animation="border" variant="primary" />
      <LoadingText>Загрузка...</LoadingText>
    </Overlay>
  );
};