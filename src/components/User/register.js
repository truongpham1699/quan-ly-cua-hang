import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./User.css";

export default function Register() {
    let [newUser, setNewUser] = useState({
        name: '',
        username: '',
        password: '',
        department: '',
        role: ''
    });

    let navigate = useNavigate();

    function handleChange(e) {
        setNewUser({ ...newUser, [e.target.name]: e.target.value });
    }

    function handleRegister() {
        if (!newUser.name || !newUser.username || !newUser.password || !newUser.department || !newUser.role) {
            alert('Vui lòng điền đầy đủ thông tin');
            return;
        }
        axios.get('http://localhost:9999/users?username=' + newUser.username.trim())
            .then(res => {
                if (res.data.length > 0) {
                    alert('Tài khoản đã tồn tại');
                    return;
                }
                axios.post('http://localhost:9999/users', newUser)
                    .then(() => {
                        alert('Đăng ký thành công');
                        navigate('/login');
                    });
            });
    }

    function handleLogin() {
        navigate('/login');
    }

    return (
        <div className="register-container">
            <h2 className="register-title">Đăng ký tài khoản</h2>
            <div className="register-form">
                <input type="text" name="name" placeholder="Tên thành viên" value={newUser.name} onChange={handleChange} />
                <input type="text" name="username" placeholder="Tài khoản" value={newUser.username} onChange={handleChange} />
                <input type="password" name="password" placeholder="Mật khẩu" value={newUser.password} onChange={handleChange} />
                <input type="text" name="department" placeholder="Phòng ban" value={newUser.department} onChange={handleChange} />
                <input type="text" name="role" placeholder="Chức vụ" value={newUser.role} onChange={handleChange} />
                <button className="register-button" onClick={handleRegister}>Đăng ký</button>
                <button className="login-link" onClick={handleLogin}>Quay lại đăng nhập</button>
            </div>
        </div>
    );
}
