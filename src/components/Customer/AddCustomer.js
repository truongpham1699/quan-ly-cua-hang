import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Customer.css";

export default function AddCustomer() {
    let [customer, setCustomer] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });
    let navigate = useNavigate();

    function handleChange(e) {
        const { name, value } = e.target;
        setCustomer(prev => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        axios.post("http://localhost:9999/customers", customer)
            .then(() => navigate("/home/customers"))
            .catch(err => console.error(err));
    }

    return (
        <form className="add-customer-form" onSubmit={handleSubmit}>
            <h2 className="form-title">Thêm khách hàng</h2>
            <input name="name" placeholder="Tên" onChange={handleChange} required className="form-input" />
            <input name="email" placeholder="Email" onChange={handleChange} required className="form-input" />
            <input name="phone" placeholder="Điện thoại" onChange={handleChange} required className="form-input" />
            <input name="address" placeholder="Địa chỉ" onChange={handleChange} required className="form-input" />
            <button type="submit" className="form-button">Thêm</button>
        </form>
    );
}
