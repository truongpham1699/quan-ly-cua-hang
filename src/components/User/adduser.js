// src/components/AddUser.js
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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
            navigate("/");
    }

    return (
        <>
            <h2>Thêm người dùng mới</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Họ tên" onChange={handleChange} required /><br/>
                <input type="text" name="username" placeholder="Username" onChange={handleChange} required /><br/>
                <input type="password" name="password" placeholder="Mật khẩu" onChange={handleChange} required /><br/>
                <input type="text" name="department" placeholder="Phòng ban" onChange={handleChange} /><br/>
                <input type="text" name="role" placeholder="Vai trò" onChange={handleChange} /><br/>
                <input type="number" name="performanceScore" placeholder="Điểm hiệu suất" onChange={handleChange} /><br/>
                <button type="submit">Thêm</button>
            </form>
        </>
    );
}
