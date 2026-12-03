import React, { useState } from "react";
import { Container, Button } from "react-bootstrap";
import {
  CreateType,
  CreateBrand,
  CreateDevice,
  DeleteDevice,
  EditDevice,
  Statistics
} from "../../components";
import styled from 'styled-components';

const AdminWrapper = styled.div`
  @media (max-width: 962px) {
   display :flex;
    flex-direction: column !important;
  
}
` 

export const Admin = () => {
  const [typeVisible, setTypeVisible] = useState(false);
  const [brandVisible, setBrandVisible] = useState(false);
  const [deviceVisible, setDeviceVisible] = useState(false);
  const [editDeviceVisible, setEditDeviceVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);
  return (
    <AdminWrapper>
    
    <Container style={{margin: "20px"}} className="d-flex flex-column">
      <Button
        style={{ width: "300px" }}
        className="mt-2"
        onClick={() => setTypeVisible(true)}
      >
        Добавить тип
      </Button>
      <Button
        style={{ width: "300px" }}
        className="mt-2"
        onClick={() => setBrandVisible(true)}
      >
        Добавить бренд
      </Button>
      <Button
        style={{ width: "300px" }}
        className="mt-2"
        onClick={() => setDeviceVisible(true)}
      >
        Добавить устройство
      </Button>
      <Button
          style={{ width: "300px" }}
          className="mt-2"
          variant="warning"
          onClick={() => setEditDeviceVisible(true)}
        >
          Редактировать устройство
        </Button>
      <Button
        style={{ width: "300px" }}
        className="mt-2"
        variant="danger"
        onClick={() => setDeleteVisible(true)}
      >
        Удалить устройство
      </Button>
      <CreateType show={typeVisible} onHide={() => setTypeVisible(false)} />
      <CreateBrand show={brandVisible} onHide={() => setBrandVisible(false)} />
      <CreateDevice
        show={deviceVisible}
        onHide={() => setDeviceVisible(false)}
      />
      <EditDevice show={editDeviceVisible} onHide={() => setEditDeviceVisible(false)} />
      <DeleteDevice
        show={deleteVisible}
        onHide={() => setDeleteVisible(false)}
      />
    </Container>

    <Container style={{margin: "20px"}} className="d-flex flex-column">
      <Statistics />
    </Container>
    </AdminWrapper>
    
  );
};
