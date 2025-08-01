import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./User.css"

export default function EditUser() {
    let { id } = useParams();
    let navigate = useNavigate();
    let [user, setUser] = useState({
        name: '',
        username: '',
        password: '',
    });

    useEffect(() => {
        axios.get(`http://localhost:5000/users/${id}`)
            .then((res) => {
                setUser(res.data);
            });
    }, [id]);

    function handleChange(e) {
        setUser({ ...user, [e.target.name]: e.target.value });
    }

    function handleSave() {
        axios.put(`http://localhost:5000/users/${id}`, user)
            .then((res) => {
                alert('Cập nhật thành công');
                navigate("/home/users");
            });
    }

    return (
        <div className="edit-user-container">
            <h2 className="edit-user-title">Chỉnh sửa người dùng</h2>
            <div className="edit-user-form">
                <input
                    type="text"
                    name="name"
                    placeholder="Tên"
                    value={user.name}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="username"
                    placeholder="Tài khoản"
                    value={user.username}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="password"
                    placeholder="Mật khẩu"
                    value={user.password}
                    onChange={handleChange}
                />
                <button className="save-button" onClick={handleSave}>Lưu</button>
            </div>
        </div>
    );
}
