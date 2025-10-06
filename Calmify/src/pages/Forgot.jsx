import React, { useState } from "react";
import "../styles/Login.css";
import { Link } from "react-router-dom";
import axios from "axios";

function Forgot() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/forgot", {
        email,
      });
      setMessage(
        "✅ " +
          res.data.message +
          " - vui lòng kiểm tra email để nhận UserID và link đặt lại mật khẩu."
      );
    } catch (err) {
      setMessage(
        "❌ " + (err.response?.data?.error || "Không thể kết nối server")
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
          <h2>Quên Mật khẩu</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Nhập email đã đăng ký"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-login">
              Gửi thông tin
            </button>
          </form>

          {message && <p>{message}</p>}

          <p>
            <Link to="/">Quay lại đăng nhập</Link>
          </p>
        </div>
        <div className="login-image">
          <img src="/login-illustration.png" alt="forgot" />
        </div>
      </div>
    </div>
  );
}

export default Forgot;
