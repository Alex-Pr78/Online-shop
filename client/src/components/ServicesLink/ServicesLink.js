import { Link } from "react-router-dom";
import { SERVICES_ROUTE } from "../../utils/constants";
import styled from "styled-components";

const StyledLink = styled(Link)`
  display: block;
  padding: 12px 16px;
  height: 54px;
  margin-bottom: 20px;
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  text-align: center;
  color: #0d6efd;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    background-color: #0d6efd;
    color: #fff;
  }

`;

export const ServicesLink = () => {
  return (
    <StyledLink to={SERVICES_ROUTE}>
      Сервисы и услуги
    </StyledLink>
  );
};