import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import "../styles/Login.css";
import axios from "axios";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token"); // lấy token từ URL
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage("❌ Mật khẩu xác nhận không khớp.");
      return;
    }
    try {
      const res = await axios.post("http://localhost:5000/api/reset-password", {
        token,
        password,
      });
      setMessage("✅ " + res.data.message + " - bạn có thể đăng nhập lại.");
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
          <h2>Đặt lại mật khẩu</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="password"
              placeholder="Mật khẩu mới"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Xác nhận mật khẩu"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn-login">
              Cập nhật mật khẩu
            </button>
          </form>

          {message && <p>{message}</p>}

          <p>
            <Link to="/">Quay lại đăng nhập</Link>
          </p>
        </div>
        <div className="login-image">
          <img src="/login-illustration.png" alt="reset-password" />
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
