import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./User.css";

export default function ManageUser() {
    let [department, setDepartment] = useState([]);
    let [userDepartment, setUserDepartment] = useState([]);
    let [selectedDepartment, setSelectedDepartment] = useState('');
    let [search, setSearch] = useState({ name: '' });
    let navigate = useNavigate();
    let user = JSON.parse(localStorage.getItem('user')) || {};

    useEffect(() => {
        if (!user) {
            alert("Bạn chưa đăng nhập");
            navigate("/login");
            return;
        }
        axios.get('http://localhost:9999/users')
            .then(res => {
                let departmentList = [...new Set(res.data.map(d => d.department))];
                setDepartment(departmentList);
            });
    }, []);

    function handleSelectedDepartment(departmentName) {
        setSelectedDepartment(departmentName);
        axios.get('http://localhost:9999/users').then(res => {
            let filterUser = res.data.filter(user => user.department === departmentName &&
                user.name.toLowerCase().includes(search.name.toLowerCase()));
            setUserDepartment(filterUser);
        });
    }

    function handleSearch(e) {
        let newSearch = { ...search, [e.target.name]: e.target.value };
        setSearch(newSearch);
        if (selectedDepartment) {
            axios.get('http://localhost:9999/users').then(res => {
                let filtered = res.data.filter(d => d.department === selectedDepartment &&
                    d.name.toLowerCase().includes(e.target.value.toLowerCase()));
                setUserDepartment(filtered);
            });
        }
    }

    function sortUser() {
        let sorted = [...userDepartment].sort((a, b) => a.name.localeCompare(b.name));
        setUserDepartment(sorted);
    }

    function goToAddUser() {
        navigate('add-user');
    }

    function handleDelete(id) {
        axios.delete(`http://localhost:9999/users/${id}`)
            .then(() => {
                let updatedUser = userDepartment.filter(user => user.id !== id);
                setUserDepartment(updatedUser);
            });
    }

    return (
        <div className="manage-user-container">
            <div className="department-list">
                <h2>Danh sách phòng ban</h2>
                <ul>
                    {department.map((department, index) => (
                        <li
                            key={index}
                            className={selectedDepartment === department ? 'active' : ''}
                            onClick={() => handleSelectedDepartment(department)}
                        >
                            {department}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="user-detail">
                <div className="user-header">
                    <h2>Thành viên trong phòng: <span>{selectedDepartment}</span></h2>
                    <button className="add-user-btn" onClick={goToAddUser}>+ Thêm người dùng</button>
                </div>

                <div className="search-sort">
                    <input
                        type="text"
                        name="name"
                        placeholder="Tìm theo tên"
                        value={search.name}
                        onChange={handleSearch}
                    />
                    <button onClick={sortUser}>Sắp xếp A-Z</button>
                </div>

                <ul className="user-list">
                    {userDepartment.map(user => (
                        <li key={user.id}>
                            <span>{user.name} - {user.role}</span>
                            <div className="action-buttons">
                                <button onClick={() => handleDelete(user.id)}>🗑️ Xóa</button>
                                <Link to={`edit-user/${user.id}`}><button>✏️ Sửa</button></Link>
                                <Link to={`detail-user/${user.id}`}><button>👁️ Xem</button></Link>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
