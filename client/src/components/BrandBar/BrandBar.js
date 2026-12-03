import { useContext } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../../index";
import ListGroup from "react-bootstrap/ListGroup";

export const BrandBar = observer(() => {
  const { device } = useContext(Context);
  const brands = device?.brands || [];
  return (
    <ListGroup style={{ boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)", width: "300px"}}>
      <ListGroup.Item
        style={{cursor: 'pointer', fontWeight: 'bold'}}
        active={device.selectedType?._id === undefined}
        onClick={() => device.setSelectedBrand(null)}
      >
        Показать все бренды
      </ListGroup.Item>
      {brands.map((brand) => (
        <ListGroup.Item
          key={brand.id}
          style={{cursor: 'pointer'}}
          active={brand._id === device.selectedType?.id}
          onClick={() => device.setSelectedBrand(brand)}
        >
          {brand.name}
        </ListGroup.Item>
      ))}
    </ListGroup>    
  );
});
