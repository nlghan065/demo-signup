import React, { useState } from "react";
import "../styles/Register.css";
import { Link } from "react-router-dom";
import { registerUser } from "../services/api";

function Register() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    age: "",
    gender: "",
    job: "",
    ban_hoc: "",
    nganh: "",
  });

  const [userId, setUserId] = useState(null); // để lưu user_id trả về từ BE

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await registerUser(formData);
      setUserId(res.data.user_id); // lấy user_id từ BE
      alert("Đăng ký thành công! UserID của bạn là: " + res.data.user_id);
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
          <h2>Hãy để chúng tôi hiểu hơn về bạn</h2>

          {userId ? (
            <div>
              <p>
                🎉 Tài khoản đã được tạo thành công! <br />
                <strong>UserID của bạn: {userId}</strong>
              </p>
              <p>
                👉 Hãy lưu lại UserID này để đăng nhập. <br />
                (Chúng tôi cũng đã gửi UserID vào email của bạn)
              </p>
              <Link to="/">Về trang đăng nhập</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Email */}
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              {/* Password */}
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              {/* Hàng 1: Tuổi + Giới tính */}
              <div className="form-row">
                <select
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                >
                  <option value="">Chọn tuổi</option>
                  {Array.from({ length: 9 }, (_, i) => i + 16).map((age) => (
                    <option key={age} value={age}>
                      {age}
                    </option>
                  ))}
                </select>

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Chọn giới tính</option>
                  <option value="male">Nam</option>
                  <option value="female">Nữ</option>
                  <option value="other">Khác</option>
                </select>
              </div>

              {/* Hàng 2: Công việc + phụ thuộc */}
              <div
                className={`form-row ${
                  formData.job === "student" ||
                  formData.job === "university_students"
                    ? ""
                    : "single"
                }`}
              >
                <select
                  name="job"
                  value={formData.job}
                  onChange={handleChange}
                  required
                >
                  <option value="">Chọn công việc</option>
                  <option value="student">Học sinh</option>
                  <option value="university_students">Sinh viên</option>
                  <option value="jober">Đã đi làm</option>
                  <option value="no_jober">Không đi học và đi làm</option>
                </select>

                {formData.job === "student" && (
                  <select
                    name="ban_hoc"
                    value={formData.ban_hoc}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Chọn khối đang học</option>
                    <option value="ktn">Khối tự nhiên</option>
                    <option value="kxh">Khối xã hội</option>
                    <option value="ko">Không thuộc khối nào</option>
                  </select>
                )}

                {formData.job === "university_students" && (
                  <select
                    name="nganh"
                    value={formData.nganh}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Chọn ngành đang học</option>
                    <option value="nyd">Ngành y dược</option>
                    <option value="nkt">Ngành kỹ thuật</option>
                    <option value="nsp">Ngành sư phạm</option>
                    <option value="nnn">Ngành ngôn ngữ</option>
                    <option value="nxh">Ngành xã hội</option>
                  </select>
                )}
              </div>

              <button type="submit" className="btn-login">
                Đăng ký
              </button>
            </form>
          )}

          <p>
            Bạn đã có tài khoản <Link to="/">Đăng nhập</Link>
          </p>
        </div>

        <div className="login-image">
          <img src="/login-illustration.png" alt="login" />
        </div>
      </div>
    </div>
  );
}

export default Register;
