import styled from 'styled-components';

const ButtonContainer = ({ children, className, width, margin, padding, ...props }) => {
	return (
		<button className={className} {...props}>
			{children}
		</button>
	);
};

export const Button = styled(ButtonContainer)`
	width: ${({ width = '100%' }) => width};
	margin: ${({ margin = '0 auto' }) => margin};
	padding: ${({ padding = '10px' }) => padding};
	background-color: ${({ background = '#3498db' }) => background};
	color: ${({ color = '#fff' }) => color};
	border: ${({ border = 'none' }) => border};
	border-radius: 4px;
	box-shadow: 0px 5px 5px 0px rgba(0, 0, 0, 0.51);
	cursor: pointer;
	font-size: 14px;
	transition: background-color 0.3s;

	&:hover {
		background-color: ${({ hover = '#1f77b1' }) => hover};
		color: #fff;
	}

	@media (max-width: 768px) {
		padding: 6px 14px;
		font-size: 13px;
	}

	&:disabled {
		background: #fff;
		color: #fff;
		cursor: default;
		border: none;
	}
`;
