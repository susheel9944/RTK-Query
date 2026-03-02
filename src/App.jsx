import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/HomePage/Home";
import "./App.css";
import ListProduct from "./pages/ListProduct/ListProduct";
import UpdateProduct from "./pages/ProductUpdate/ProductUpdate";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list-product" element={<ListProduct />} />
        <Route path="/update/:id" element={<UpdateProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
