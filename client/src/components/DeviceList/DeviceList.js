import { useContext } from "react";
import { Context } from "../../index";
import { observer } from "mobx-react-lite";
import { DeviceItem } from "../DeviceItem/DeviceItem";
import styled from "styled-components";

const Div = styled.div`
  display: flex;
  flex-wrap: wrap;

  @media (max-width : 1399px) {
    justify-content: center;
  }
`;

export const DeviceList = observer(() => {
  const { device } = useContext(Context);
  const devices = device?.devices || [];
  return (
    <Div >
      {devices.map((item) => (
        <DeviceItem key={item.id} device={item} />
      ))}
    </Div>
  );
});
