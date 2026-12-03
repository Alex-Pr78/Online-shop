import styled from 'styled-components';
import { Link } from 'react-router-dom';

const NavItemContainer = ({ children, className, width, margin, padding, ...props }) => {
	return (
		<Link className={className} {...props}>
			{children}
		</Link>
	);
};

export const NavItem = styled(NavItemContainer)`
	padding: 0;
  margin: 0;
	width: ${( width = "75px") => width};
	text-align: center;
	color: ${({ color = '#fff' }) => color};
	font-size: 14px;
  cursor: pointer;
	text-decoration: none;
	transition: color 0.3s;

	&:hover {
		color: ${({ hover = '#2980b9' }) => hover};
		background-color: ${({transparent = 'transparent'}) => transparent};
		// text-decoration: ${({ decoration = 'underline' }) => decoration};
	}

  @media (max-width: 768px) {
     font-size: 13px;
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  margin-right: 30px;
  gap: 45px;

  @media (max-width: 768px) {
    gap: 45px;
    order: 3;
    width: 100%;
    justify-content: center;
  }
`;

export const Div = styled.div`
  display: flex;
  gap: 30px;
`;