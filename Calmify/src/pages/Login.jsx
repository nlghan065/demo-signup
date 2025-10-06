import React, { useState } from "react";
import "../styles/Login.css";
import { Link } from "react-router-dom";
import { loginUser } from "../services/api";

function Login() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await loginUser({ user_id: userId, password });
      alert("Đăng nhập thành công!");
      console.log("User:", res.data.user);
    } catch (err) {
      alert(
        "Lỗi: " + (err.response?.data?.error || "Không thể kết nối server")
      );
    }
  };

  return (
    <div className="login-page">
      <nav className="navbar">
        <logo>Calmify</logo>
      </nav>

      <div className="login-container">
        <div className="login-box">
          <h2>Đăng nhập</h2>
          <input
            type="text"
            placeholder="Email"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
          <input
            type="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn-login" onClick={handleLogin}>
            Đăng nhập
          </button>
          <p>
            Bạn chưa có tài khoản? <Link to="/register">Đăng ký</Link>
          </p>
          <p>
            Quên mật khẩu? <Link to="/forgot">Lấy lại mật khẩu</Link>
          </p>
        </div>
        <div className="login-image">
          <img src="/login-illustration.png" alt="login" />
        </div>
      </div>
    </div>
  );
}

export default Login;
