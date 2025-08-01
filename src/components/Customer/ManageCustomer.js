import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Customer.css";

export default function ManageCustomer() {
    let [customers, setCustomers] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:9999/customers")
            .then(res => setCustomers(res.data))
            .catch(err => console.error(err));
    }, []);
    return (
        <div className="customer-container">
            <h2 className="customer-title">Quản lý khách hàng</h2>
            <Link className="add-link" to="/home/add-customer">+ Thêm khách hàng</Link>
            <table className="customer-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Tên</th>
                    <th>Email</th>
                    <th>Điện thoại</th>
                    <th>Địa chỉ</th>
                    <th>Thao tác</th>
                </tr>
                </thead>
                <tbody>
                {customers.map(c => (
                    <tr key={c.id}>
                        <td>{c.id}</td>
                        <td>{c.name}</td>
                        <td>{c.email}</td>
                        <td>{c.phone}</td>
                        <td>{c.address}</td>
                        <td>
                            <Link className="action-link" to={`/home/detail-customer/${c.id}`}>Chi tiết</Link>{" "}
                            |{" "}
                            <Link className="action-link" to={`/home/edit-customer/${c.id}`}>Sửa</Link>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
