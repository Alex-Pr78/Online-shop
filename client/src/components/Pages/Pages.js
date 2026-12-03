import { observer } from "mobx-react-lite";
import { useContext } from "react";
import { Context } from "../../index";
import { Pagination } from "react-bootstrap";

export const Pages = observer(() => {
  const { device } = useContext(Context);
  const pageCount = Math.ceil(device.totalCount / device.limit);
  const pages = [];

  for (let i = 0; i < pageCount; i++) {
    pages.push(i + 1);
  }

  return (
    <Pagination className="mt-5" style={{ justifyContent: 'center', gap: "10px" }}>

      <Pagination.Prev 
        disabled={device.page === 1} 
        onClick={() => device.setPage(device.page - 1)}
      />

      {pages.map((page) => (
        <Pagination.Item 
          key={page} 
          active={device.page === page} 
          onClick={() => device.setPage(page)}
        >
          {page}
        </Pagination.Item>
      ))}

      <Pagination.Next 
        disabled={device.page === pageCount} 
        onClick={() => device.setPage(device.page + 1)}
      />
    </Pagination>
  );
});