import { forwardRef } from 'react';
import styled from 'styled-components';

const InputContainer = forwardRef(({ className, width, ...props }, ref) => {
	return <input className={className} {...props} ref={ref}/>;
});

export const Input = styled(InputContainer)`
	padding: 10px;
	width: ${({ width = '100%' }) => width};
	margin: 0 auto;
	border: 1px solid #ddd;
	border-radius: 6px;
	height: 30px;
	font-size: 18px;
	outline: none;
	transition: border-color 0.3s;

	&:focus {
		border-color: #3498db;
	}
`;