import { useGetSingleProductQuery } from "../../ReduxToolkit/ProductList";

const ProductDetail = () => {
  const {
    data: singleProduct,
    error: singleProductError,
    isLoading: singleProductLoading,
  } = useGetSingleProductQuery(32);
  return (
    <>
      <div>
        <div style={{ color: "red", fontSize: "40px", margin: "20px" }}>
          Single Product
        </div>
        <>
          <div className="card">
            <img
              src={singleProduct?.images[0]}
              alt="Avatar"
              style={{ width: "400px" }}
            />
            <div className="container">
              <h4>
                <b>{singleProduct?.title}</b>
              </h4>
              <p style={{ width: "400px" }}>{singleProduct?.description}</p>
              <Link to="/update">
                {" "}
                <p>Product Update</p>
              </Link>
            </div>
          </div>
        </>
      </div>
    </>
  );
};

export default ProductDetail;
