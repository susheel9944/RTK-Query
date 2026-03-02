import { Link } from "react-router-dom";
import { useGetAllProductQuery } from "../../ReduxToolkit/ProductList";

function ListProduct() {
  const { data, isLoading } = useGetAllProductQuery();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Product List</h2>

      {data?.map((item) => (
        <div className="card" key={item.id}>
          <img src={item?.images[0]} alt="Avatar" style={{ width: "400px" }} />
          <div className="container">
            <h4>
              <b>{item?.title}</b>
            </h4>
            <p style={{ width: "400px" }}>{item?.description}</p>
            <Link to={`/update/${item.id}`}>
              {" "}
              <p>Product Update</p>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ListProduct;
