import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  useGetSingleProductQuery,
  useUpdateProductMutation,
} from "../../ReduxToolkit/ProductList";
import "./UpdateProduct.css";

function UpdateProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useGetSingleProductQuery(id);
  const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    categoryId: "",
    images: "",
  });

  useEffect(() => {
    if (data) {
      setFormData({
        title: data.title,
        price: data.price,
        description: data.description,
        categoryId: data.category?.id || "",
        images: data.images?.[0] || "",
      });
    }
  }, [data]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updateData = {
      title: formData.title,
      price: Number(formData.price),
      description: formData.description,
      categoryId: Number(formData.categoryId),
      images: [formData.images],
    };

    try {
      await updateProduct({ id, updateData }).unwrap();
      alert("update Successfully");
      navigate("/list-product", { replace: true });
    } catch (error) {
      console.error("Update failed", error);
    }
  };

  if (isLoading) return <div className="loading">Loading product...</div>;

  return (
    <div className="update-container">
      <div className="update-card">
        <h2>Update Product</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Category ID</label>
            <input
              type="number"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              name="images"
              value={formData.images}
              onChange={handleChange}
            />
          </div>

          <button type="submit" disabled={updating}>
            {updating ? "Updating..." : "Update Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateProduct;
