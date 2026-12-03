import { useState, useContext } from "react";
import {
  FormContainer,
  FormWrapper,
  Title,
  ErrorMessage,
  Div,
} from "./StyleForm";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Input, StyledLink } from "../../components";
import { PageContainer } from "../../components";
import {
  LOGIN_ROUTE,
  REGISTRATION_ROUTE,
  SHOP_ROUTE,
} from "../../utils/constants";
import { registration, login } from "../../http/userAPI";
import { observer } from "mobx-react-lite";
import { Context } from "../../index";

export const Auth = observer(() => {
  const { user } = useContext(Context);
  const location = useLocation();
  const navigate = useNavigate();
  const isLogin = location.pathname === LOGIN_ROUTE;
  const [loginValue, setLoginValue] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  const click = async (e) => {
    e.preventDefault();
    try {
      let data;
      if (isLogin) {
        data = await login(email, password);
      } else {
        data = await registration(email, password, loginValue);
      }
      user.setUser(data);
      user.setIsAuth(true);
      navigate(SHOP_ROUTE);
    } catch (e) {
      const message = e.response?.data?.message || e.response?.data;
      alert(message);
    }
  };

  return (
    <PageContainer>
      <FormWrapper>
        <FormContainer>
          <Title>{isLogin ? "Авторизация" : "Регистрация"}</Title>
          {!isLogin && (
            <Input
              type="text"
              placeholder="Введите login..."
              value={loginValue}
              onChange={(e) => setLoginValue(e.target.value)}
            />
          )}
          <Input
            type="text"
            placeholder="Введите ваш email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            type="password"
            placeholder="Пароль..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {!isLogin && (
            <Input
              type="password"
              placeholder="Проверка пароля..."
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
            />
          )}
          <ErrorMessage />
          <Button
            type="submit"
            width="44%"
            background="#5e63ff"
            hover="#4a4fff"
            onClick={click}
          >
            {isLogin ? "Войти" : "Регистрация"}
          </Button>
          {isLogin ? (
            <Div>
              Нет аккаунта{" "}
              <StyledLink to={REGISTRATION_ROUTE}>
                Зарегистрируйтесь!
              </StyledLink>
            </Div>
          ) : (
            <Div>
              Есть аккаунт <StyledLink to={LOGIN_ROUTE}>Войдите!</StyledLink>
            </Div>
          )}
        </FormContainer>
      </FormWrapper>
    </PageContainer>
  );
});
