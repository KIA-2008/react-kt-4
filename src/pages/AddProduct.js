function AddProduct({ onBack }) {
  return (
    <div className="form-page">
      <button className="back-btn" onClick={onBack}>Назад</button>
      <h1>Добавить товар</h1>
      <form>
        <input type="text" placeholder="Название товара" />
        <input type="number" placeholder="Цена" />
        <textarea placeholder="Описание" />
        <input type="text" placeholder="Ссылка на изображение" />
        <button type="submit">Добавить</button>
      </form>
    </div>
  );
}

export default AddProduct;