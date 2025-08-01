import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {Link} from "react-router-dom";
import "./User.css";

export default function Login() {
    let [loginAcc, setLoginAcc] = useState({ username: "", password: "" });
    let navigate = useNavigate();

    useEffect(() => {
        let user = JSON.parse(localStorage.getItem("user"));
        if (user) navigate("/home");
    }, [navigate]);

    function handleChange(e) {
        setLoginAcc({ ...loginAcc, [e.target.name]: e.target.value });
    }

    function handleLogin() {
        axios.get("http://localhost:9999/users")
            .then((res) => {
                let users = res.data;
                let foundUser = users.find(user =>
                    user.username.trim() === loginAcc.username.trim() &&
                    user.password.trim() === loginAcc.password.trim()
                );

                if (foundUser) {
                    localStorage.setItem("user", JSON.stringify(foundUser));
                    alert("Đăng nhập thành công!");
                    navigate("/home");
                } else {
                    alert("Tài khoản hoặc mật khẩu không đúng");
                }
            })
            .catch(() => {
                alert("Lỗi đăng nhập");
            });
    }

    function goToRegister() {
        navigate("/register");
    }

    return (
        <div className="login-container">
            <h2 className="login-title">Đăng nhập</h2>
            <div className="login-form">
                <input
                    type="text"
                    placeholder="Tên đăng nhập"
                    name="username"
                    value={loginAcc.username}
                    onChange={handleChange}
                />
                <input
                    type="password"
                    placeholder="Mật khẩu"
                    name="password"
                    value={loginAcc.password}
                    onChange={handleChange}
                />
                <button className="login-button" onClick={handleLogin}>Đăng nhập</button>
                <button className="register-button" onClick={goToRegister}>Đăng ký</button>
            </div>
        </div>
    );
}
