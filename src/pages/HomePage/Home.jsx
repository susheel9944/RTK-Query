import { useState } from "react";
import { useCreateProductMutation } from "../../ReduxToolkit/ProductList";
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [createProduct, { isLoading: isCreated, error: createError }] =
    useCreateProductMutation();

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    categoryId: "",
    images: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: formData.title,
      price: Number(formData.price),
      description: formData.description,
      categoryId: Number(formData.categoryId),
      images: [formData.images],
    };

    try {
      await createProduct(payload).unwrap();
      alert("Product Created Successfully");
      navigate("/list-product");

      setFormData({
        title: "",
        price: "",
        description: "",
        categoryId: "",
        images: "",
      });
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2>Create Product</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Category ID</label>
            <input
              type="number"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="text"
              name="images"
              value={formData.images}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" disabled={isCreated}>
            {isCreated ? "Creating..." : "Create Product"}
          </button>

          {createError && <p className="error">Error creating product</p>}
        </form>
      </div>
    </div>
  );
}

export default Home;
