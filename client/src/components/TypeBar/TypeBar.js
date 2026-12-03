import { useContext } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../../index";
import ListGroup from "react-bootstrap/ListGroup";

export const TypeBar = observer(() => {
  const { device } = useContext(Context);
  const types = device?.types || [];
  return (
    <ListGroup style={{ boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)", width: "300px"}}>
      <ListGroup.Item
        style={{cursor: 'pointer', fontWeight: 'bold'}}
        active={device.selectedType?._id === undefined}
        onClick={() => device.setSelectedType(null)}
      >
        Показать весь каталог
      </ListGroup.Item>
      {types.map((type) => (
        <ListGroup.Item
          key={type.id}
          style={{cursor: 'pointer'}}
          active={type._id === device.selectedType?.id}
          onClick={() => device.setSelectedType(type)}
        >
          {type.name}
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
});
