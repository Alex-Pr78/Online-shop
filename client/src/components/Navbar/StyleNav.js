import styled from "styled-components";
import { Link } from 'react-router-dom';

export const Header = styled.div`
  display: flex;
  height: 80px;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  background-color: #231f1f;
  color: #fff;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  @media (max-width: 768px) {
    padding: 10px 15px;
    height: 112px;
    flex-wrap: wrap;
    gap: 10px;
  }
`;

export const Logo = styled(Link)`
  font-size: 24px;
	
  font-weight: bold;
  cursor: pointer;
  text-decoration: none;
  color: #fff;

	svg {
    fill: #3498db;
  }


  @media (max-width: 768px) {
    font-size: 20px;
  }
`;
