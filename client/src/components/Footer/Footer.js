import styled from 'styled-components';

const FooterContent = ({className}) => {
	return (
		<footer className={className}>
			<span>© 2026 Онлайн магазин. Все права защищены.</span>
		</footer>
	)
}
export const Footer = styled(FooterContent)`
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 20px;
	background-color: #2c3e50;
	color: #fff;
	font-size: 14px;
	margin-top: auto;

`;
