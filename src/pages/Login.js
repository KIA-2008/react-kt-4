function Login({ onBack }) {
  return (
    <div className="form-page">
      <button className="back-btn" onClick={onBack}>Назад</button>
      <h1>Вход</h1>
      <form>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Пароль" />
        <button type="submit">Войти</button>
      </form>
    </div>
  );
}

export default Login;