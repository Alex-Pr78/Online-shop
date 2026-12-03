import styled from 'styled-components';

export const FormWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;
  padding: 40px 20px;
`;

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 400px;
  gap: 16px;
  padding: 40px;
  background-color: #f1f1f4;
  border-radius: 12px;
  border: 1px solid #32333d;
  box-shadow: 5px 8px 8px 0px rgba(0, 0, 0, 0.31);
`;

export const Title = styled.h2`
  text-align: center;
  color: #000;
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 8px;
`;

export const ErrorMessage = styled.span`
  color: #ff6b6b;
  font-size: 13px;
  text-align: center;
  min-height: 18px;
`;

export const Div = styled.div`
  text-align: center;
`;