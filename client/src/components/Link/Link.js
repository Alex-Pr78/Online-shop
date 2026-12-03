import styled from 'styled-components';
import { Link } from 'react-router-dom';

const LinkContainer = ({ children, className, width, margin, padding, ...props }) => {
	return (
		<Link className={className} {...props}>
			{children}
		</Link>
	);
};

export const StyledLink = styled(LinkContainer)`
	padding: 0;
  margin: 0;
	width: ${( width = "100%") => width};
	text-align: center;
	color: ${({ color = '#3498db' }) => color};
	font-size: 16px;
	text-decoration: none;
	transition: color 0.3s;

	&:hover {
		color: ${({ hover = '#2980b9' }) => hover};
		background-color: ${({transparent = 'transparent'}) => transparent};
		// text-decoration: ${({ decoration = 'underline' }) => decoration};
	}
`;
