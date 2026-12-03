import { Container } from "react-bootstrap";
import { useContext, useEffect } from "react";
import Col from "react-bootstrap/Col";
import {
  BrandBar,
  TypeBar,
  DeviceList,
  Pages,
  SearchBar,
  ServicesLink,
} from "../../components";
import { observer } from "mobx-react-lite";
import {
  fetchTypes,
  fetchBrands,
  fetchDevices,
  getBasket,
} from "../../http/deviceAPI";
import { Context } from "../../index";
import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  margin: 20px;
  gap: 10px;

  @media (max-width: 1200px) {
    flex-direction: column;
    align-items: center;
  }
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 1200px) {
    justify-content: center;
    flex-direction: row;
  }

  @media (max-width: 1000px) {
    justify-content: center;
    margin: 0 auto;
    align-item: center;
    flex-direction: column;
  }
`;

export const Shop = observer(() => {
  const { device, feedback, basket, user } = useContext(Context);

  useEffect(() => {
    fetchTypes().then((data) => device.setTypes(data));
    fetchBrands().then((data) => device.setBrands(data));
    fetchDevices(null, null, 1, 9).then((data) => {
      device.setDevices(data.devices);
      device.setTotalCount(data.total);
    });

    if (user.isAuth) {
      getBasket().then((data) => {
        basket.setItems(data.devices);
        basket.setTotalCount(data.devices.length);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchDevices(
      device.selectedType?.id,
      device.selectedBrand?.id,
      device.page,
      9,
      device.searchTerm,
      device.sortPrice,
      device.sortRating,
    ).then((data) => {
      device.setDevices(data.devices);
      device.setTotalCount(data.total);

      const deviceIds = data.devices.map((d) => d._id || d.id);
      if (deviceIds.length > 0) {
        feedback.loadFeedbackCounts(deviceIds);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    device.page,
    device.selectedType,
    device.selectedBrand,
    device.searchTerm,
    device.sortPrice,
    device.sortRating,
  ]);

  return (
    <Container>
      <Wrapper>
        <Sidebar>
          <TypeBar />
          <BrandBar />
          <ServicesLink />
        </Sidebar>
        <Col md={9}>
          <SearchBar />
          <DeviceList />
          <Pages />
        </Col>
      </Wrapper>
    </Container>
  );
});
