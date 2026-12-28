import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddProduct from "./pages/AddProduct";
import products from "./data/products";

function App() {
  const [page, setPage] = useState("home");
  const [selectedProductId, setSelectedProductId] = useState(null);

  const goHome = () => {
    setPage("home");
    setSelectedProductId(null);
  };

  const openProduct = (id) => {
    setSelectedProductId(id);
    setPage("product");
  };

  return (
    <div className="App">
      <Header />

      <nav className="main-nav">
        <button onClick={goHome}>Главная</button>
        <button onClick={() => setPage("login")}>Вход</button>
        <button onClick={() => setPage("register")}>Регистрация</button>
        <button onClick={() => setPage("add")}>Добавить товар</button>
      </nav>

      <main className="content">
        {page === "home" && (
          <Home products={products} onSelectProduct={openProduct} />
        )}
        {page === "product" && (
          <ProductPage productId={selectedProductId} onBack={goHome} />
        )}
        {page === "login" && <Login onBack={goHome} />}
        {page === "register" && <Register onBack={goHome} />}
        {page === "add" && <AddProduct onBack={goHome} />}
      </main>

      <Footer />
    </div>
  );
}

export default App;