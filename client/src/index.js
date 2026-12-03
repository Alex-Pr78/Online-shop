import React, { createContext } from "react";
import { createRoot } from "react-dom/client";
import UserStore from "./store/UserStore";
import DeviceStore from "./store/DeviceStore";
import BasketStore from "./store/BasketStore";
import FeedbackStore from "./store/FeedbackStore";
import App from "./App";

export const Context = createContext(null);

const root = createRoot(document.getElementById("root"));
root.render(
  <Context.Provider
    value={{
      user: new UserStore(),
      device: new DeviceStore(),
      basket: new BasketStore(),
      feedback: new FeedbackStore()
    }}
  >
    <App />
  </Context.Provider>,
);
