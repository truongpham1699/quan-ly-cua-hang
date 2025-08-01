import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./User.css";

export default function AddUser() {
    let [user, setUser] = useState({
        name: "",
        username: "",
        password: "",
        department: "",
        role: "",
        performanceScore: "",
    });

    let navigate = useNavigate();

    function handleChange(e) {
        setUser({ ...user, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        axios.post("http://localhost:9999/users", user);
        alert("Thêm người dùng thành công!");
        navigate("/home/users");
    }

    return (
        <div className="add-user-container">
            <h2 className="add-user-title">Thêm người dùng mới</h2>
            <form className="add-user-form" onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Họ tên" onChange={handleChange} required />
                <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
                <input type="password" name="password" placeholder="Mật khẩu" onChange={handleChange} required />
                <input type="text" name="department" placeholder="Phòng ban" onChange={handleChange} />
                <input type="text" name="role" placeholder="Vai trò" onChange={handleChange} />
                <input type="number" name="performanceScore" placeholder="Điểm hiệu suất" onChange={handleChange} />
                <button type="submit" className="add-user-button">Thêm</button>
            </form>
        </div>
    );
}
