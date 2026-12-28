import products from "../data/products";

function ProductPage({ productId, onBack }) {
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="page">
        <button className="back-btn" onClick={onBack}>Назад</button>
        <p>Товар не найден</p>
      </div>
    );
  }

  return (
    <div className="product-page">
      <button className="back-btn" onClick={onBack}>Назад</button>
      <div className="product-page-content">
        <img src={product.image} alt={product.name} />
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="price">$ {product.price}</p>
          <p>{product.description}</p>
          <p><b>Размеры:</b> {product.sizes.join(", ")}</p>
          <button className="add-to-cart-btn">Добавить в корзину</button>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;