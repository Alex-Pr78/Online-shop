import { useContext } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../../index";
import search from "../../icons/search.svg";
import { Form, InputGroup, Button, Image } from "react-bootstrap";
import styled from 'styled-components';

const Div = styled.div`
  display: flex;
  flex-direction: row;
  margin: 30px 10px;

  @media (max-width: 1200px) {
    flex-direction: column;
  }
`;

export const SearchBar = observer(() => {
  const { device } = useContext(Context);

  const handleSearch = (e) => {
    device.setSearchTerm(e.target.value);
    device.setPage(1);
  };

  const handleSortPrice = (e) => {
    device.setSortPrice(e.target.value);
    device.setSortRating(null);
    device.setPage(1);
  };

  const handleSortRating = (e) => {
    device.setSortRating(e.target.value);
    device.setSortPrice(null);
    device.setPage(1);
  };

  const clearFilters = () => {
    device.setSearchTerm("");
    device.setSortPrice(null);
    device.setSortRating(null);
    device.setPage(1);
  };

  return (
    <div>
      <Div className="d-flex flex-wrap gap-3 align-items-center">
        <InputGroup style={{ flex: 1, minWidth: "200px" }}>
          <InputGroup.Text>
            <i className="bi bi-search"></i> <Image width={24} src={search} />
          </InputGroup.Text>
          <Form.Control
            placeholder="Поиск по названию..."
            value={device.searchTerm || ""}
            onChange={handleSearch}
          />
        </InputGroup>

        <Form.Select
          style={{ width: "180px" }}
          value={device.sortPrice || ""}
          onChange={handleSortPrice}
        >
          <option value="">Сортировка по цене</option>
          <option value="asc">дешёвые</option>
          <option value="desc">дорогие</option>
        </Form.Select>

        <Form.Select
          style={{ width: "180px" }}
          value={device.sortRating || ""}
          onChange={handleSortRating}
        >
          <option value="">Сортировка по рейтингу</option>
          <option value="asc">низкий</option>
          <option value="desc">высокий</option>
        </Form.Select>

        {(device.searchTerm || device.sortPrice || device.sortRating) && (
          <Button variant="outline-secondary" size="sm" onClick={clearFilters}>
            ✕ Сбросить
          </Button>
        )}
      </Div>
    </div>
  );
});
