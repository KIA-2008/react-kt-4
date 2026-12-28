function Register({ onBack }) {
  return (
    <div className="form-page">
      <button className="back-btn" onClick={onBack}>Назад</button>
      <h1>Регистрация</h1>
      <form>
        <input type="text" placeholder="Имя" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Пароль" />
        <input type="password" placeholder="Подтверждение пароля" />
        <button type="submit">Зарегистрироваться</button>
      </form>
    </div>
  );
}

export default Register;