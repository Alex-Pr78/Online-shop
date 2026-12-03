import { useContext } from "react";
import { Context } from "../index";
import { addToBasket } from "../http/deviceAPI";

export const useBasket = () => {
  const { user } = useContext(Context);

  const handleAddToBasket = async (deviceId) => {
    if (!user.isAuth) {
      alert("Необходимо авторизоваться");
      return;
    }

    try {
      await addToBasket(deviceId);
      alert("Товар добавлен в корзину");
    } catch (error) {
      alert("Ошибка при добавлении в корзину");
    }
  };

  return { handleAddToBasket };
};