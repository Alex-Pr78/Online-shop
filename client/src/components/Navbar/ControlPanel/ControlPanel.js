import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../../../index";
import { Div, Nav, NavItem } from "./StylePanel";
import { Button } from "../../Button/Button";
import {
  ADMIN_ROUTE,
  BASKET_ROUTE,
  LOGIN_ROUTE,
  USER_ROUTE,
} from "../../../utils/constants";
import basket_device from "../../../icons/basket_device.svg";
import person from "../../../icons/person.svg";
import admin from "../../../icons/admin_panel.svg";

export const ControlPanel = observer(() => {
  const { user, basket } = useContext(Context);
  const navigate = useNavigate();
  const logOut = () => {
    user.setUser({});
    user.setIsAuth(false);
  };

  return (
    <>
      {user.isAuth ? (
        <Div>
          <Nav>
            <div style={{ display: "flex", flexDirection: "row" }}>
              <NavItem to={BASKET_ROUTE} hover="#ffc5a5">
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    background: `url(${basket_device}) no-repeat center center`,
                    width: 24,
                    height: 24,
                    margin: "0 auto",
                    backgroundSize: "cover",
                    fontSize: 24,
                  }}
                ></div>
                {basket.totalCount > 0 && `(${basket.totalCount})`} Корзина
              </NavItem>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ textAlign: "center" }}>
                {user.user.role === 0 && (
                  <NavItem to={ADMIN_ROUTE}>
                    <div
                      className="d-flex align-items-center justify-content-center"
                      style={{
                        background: `url(${admin}) no-repeat center center`,
                        width: 24,
                        height: 24,
                        margin: "0 auto",
                        backgroundSize: "cover",
                        fontSize: 24,
                      }}
                    ></div>
                    Админ
                  </NavItem>
                )}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <NavItem 
                style={{ display: "flex", flexDirection: "column" }}
                to={`${USER_ROUTE}/${user.user._id}`}
                hover="#07f907"
              >
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    background: `url(${person}) no-repeat center center`,
                    width: 24,
                    height: 24,
                    margin: "0 auto",
                    backgroundSize: "cover",
                    fontSize: 24,
                  }}
                ></div>
                <div style={{ textAlign: "center" }}>{user.user.login}</div>
              </NavItem>
            </div>
          </Nav>
          <Button onClick={logOut}>Выйти</Button>
        </Div>
      ) : (
        <Div>
          <Button onClick={() => navigate(LOGIN_ROUTE)}>Войти</Button>
        </Div>
      )}
    </>
  );
});
